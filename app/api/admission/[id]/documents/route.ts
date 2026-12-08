import { NextResponse } from "next/server";
import { DOCUMENT_BUCKET, DOCUMENTS, DOCUMENT_COLUMNS, DOSSIER_ID_RE, type DocumentKey } from "@/lib/admission";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "nodejs";

/**
 * Called by the browser once its uploads finish. The flags are set from what is
 * really in storage, never from what the browser says, and only ever switched on.
 */
export async function POST(_req: Request, ctx: RouteContext<"/api/admission/[id]/documents">) {
  const { id } = await ctx.params;
  if (!DOSSIER_ID_RE.test(id)) return NextResponse.json({ code: "invalid_request" }, { status: 400 });

  const supabase = supabaseAdmin();
  if (!supabase) return NextResponse.json({ code: "missing_config" }, { status: 503 });

  const { data: objects, error } = await supabase.storage.from(DOCUMENT_BUCKET).list(id, { limit: 100 });
  if (error) {
    console.error("document list failed", error.message);
    return NextResponse.json({ code: "list_failed" }, { status: 500 });
  }
  const present = DOCUMENTS.filter((k) => objects?.some((o) => o.name.startsWith(`${k}-`)));
  if (!present.length) return NextResponse.json({ documents: [] satisfies DocumentKey[] });

  const flags = Object.fromEntries(present.map((k) => [DOCUMENT_COLUMNS[k], true]));
  let { error: updateError } = await supabase.from("registrations").update(flags).eq("id", id);
  if (updateError?.code === "42703" || updateError?.code === "PGRST204") {
    // has_photos arrives with the site migration; write the columns the admin already has.
    const { has_photos: _photos, ...legacy } = flags;
    void _photos;
    ({ error: updateError } = await supabase.from("registrations").update(legacy).eq("id", id));
  }
  if (updateError) {
    console.error("document flags failed", updateError.code, updateError.message);
    return NextResponse.json({ code: "update_failed" }, { status: 500 });
  }
  return NextResponse.json({ documents: present });
}
