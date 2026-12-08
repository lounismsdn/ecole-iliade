import { NextResponse } from "next/server";
import {
  admissionSchema,
  DOCUMENT_BUCKET,
  DOCUMENTS,
  DOCUMENT_COLUMNS,
  newDossierId,
  UPLOAD_EXT,
  type UploadManifest,
  type UploadSlot,
} from "@/lib/admission";
import { getFormation } from "@/lib/cms";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ code: "invalid_request" }, { status: 400 });
  }
  const parsed = admissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ code: "invalid_request", issues: parsed.error.issues.map((i) => i.path.join(".")) }, { status: 400 });
  }
  const input = parsed.data;
  if (!(await getFormation(input.formation))) {
    return NextResponse.json({ code: "unknown_formation" }, { status: 400 });
  }

  const supabase = supabaseAdmin();
  if (!supabase) {
    // Site runs without a database: the client falls back to receipt + WhatsApp.
    return NextResponse.json({ code: "missing_config" }, { status: 503 });
  }

  // Document flags start off; /api/admission/[id]/documents switches them on from what really reached storage.
  const flags = Object.fromEntries(DOCUMENTS.map((k) => [DOCUMENT_COLUMNS[k], false]));
  const legacy = {
    full_name: input.fullName,
    phone: input.phone,
    email: input.email || null,
    selected_course_id: input.formation,
    birthdate: input.birthDate,
    registration_type: "online",
    status: "pending",
    has_birth_cert: flags.has_birth_cert,
    has_school_cert: flags.has_school_cert,
    has_id_copy: flags.has_id_copy,
    has_medical_certs: flags.has_medical_certs,
    has_police_clearance: flags.has_police_clearance,
    has_residence_cert: flags.has_residence_cert,
  };
  // Columns added by supabase/migrations/20261203_site_v2.sql.
  const extended = { ...legacy, education_level: input.level, locale: input.locale, message: input.message || null, has_photos: flags.has_photos };

  for (let attempt = 0; attempt < 3; attempt++) {
    const id = newDossierId();
    let { error } = await supabase.from("registrations").insert({ id, ...extended });
    if (error?.code === "42703" || error?.code === "PGRST204") {
      // Database not migrated yet: write the columns the current admin knows.
      ({ error } = await supabase.from("registrations").insert({ id, ...legacy }));
    }
    if (error?.code === "23505") continue; // id clash, try another
    if (error) {
      console.error("registration insert failed", error.code, error.message);
      return NextResponse.json({ code: "submission_failed" }, { status: 500 });
    }
    // The amount due is the formation's price as set in the admin (Tarifs), promotion first.
    const { data: price } = await supabase
      .from("cms_formations")
      .select("price, promo_price")
      .eq("id", input.formation)
      .maybeSingle();
    const due = Number(price?.promo_price) > 0 ? Number(price!.promo_price) : Number(price?.price) > 0 ? Number(price!.price) : undefined;
    const { error: ledgerError } = await supabase
      .from("billing_ledgers")
      .insert({ registration_id: id, total_paid: 0, registration_fee_paid: false, ...(due ? { total_due: due } : {}) });
    if (ledgerError) console.error("ledger insert failed", ledgerError.code, ledgerError.message);
    const uploads = await signUploads(supabase, id, input.files);
    return NextResponse.json({ id, uploads }, { status: 201 });
  }
  return NextResponse.json({ code: "submission_failed" }, { status: 500 });
}

/**
 * One signed upload URL per announced file, valid for two hours. The browser sends
 * each file straight to the private bucket; nothing passes through this server.
 * If the bucket is missing the list comes back empty and the papers are brought in person.
 */
async function signUploads(
  supabase: NonNullable<ReturnType<typeof supabaseAdmin>>,
  id: string,
  files: UploadManifest,
): Promise<UploadSlot[]> {
  const seen: Partial<Record<string, number>> = {};
  const slots: UploadSlot[] = [];
  for (const f of files) {
    const n = (seen[f.doc] = (seen[f.doc] ?? 0) + 1);
    const path = `${id}/${f.doc}-${n}.${UPLOAD_EXT[f.type]}`;
    const { data, error } = await supabase.storage.from(DOCUMENT_BUCKET).createSignedUploadUrl(path);
    if (error || !data) {
      console.error("signed upload url failed", error?.message);
      return [];
    }
    slots.push({ doc: f.doc, url: data.signedUrl });
  }
  return slots;
}
