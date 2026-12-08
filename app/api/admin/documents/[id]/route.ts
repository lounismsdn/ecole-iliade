import { NextResponse } from "next/server";
import { DOCUMENT_BUCKET, DOSSIER_ID_RE } from "@/lib/admission";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Admin = NonNullable<ReturnType<typeof supabaseAdmin>>;

/** Signed-in staff only: the caller's Supabase session must match a row in "profiles". */
async function staffOnly(req: Request, supabase: Admin): Promise<NextResponse | null> {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return NextResponse.json({ code: "unauthorized" }, { status: 401 });
  const { data: auth } = await supabase.auth.getUser(token);
  if (!auth.user) return NextResponse.json({ code: "unauthorized" }, { status: 401 });
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", auth.user.id).maybeSingle();
  if (!profile) return NextResponse.json({ code: "forbidden" }, { status: 403 });
  return null;
}

/** Lists a registration's uploaded files with ten-minute signed links. */
export async function GET(req: Request, ctx: RouteContext<"/api/admin/documents/[id]">) {
  const { id } = await ctx.params;
  if (!DOSSIER_ID_RE.test(id)) return NextResponse.json({ files: [] });

  const supabase = supabaseAdmin();
  if (!supabase) return NextResponse.json({ code: "missing_config" }, { status: 503 });
  const denied = await staffOnly(req, supabase);
  if (denied) return denied;

  const { data: objects, error } = await supabase.storage.from(DOCUMENT_BUCKET).list(id, { limit: 100 });
  if (error) return NextResponse.json({ code: "list_failed" }, { status: 500 });
  if (!objects?.length) return NextResponse.json({ files: [] });

  const paths = objects.map((o) => `${id}/${o.name}`);
  const { data: signed, error: signError } = await supabase.storage.from(DOCUMENT_BUCKET).createSignedUrls(paths, 600);
  if (signError || !signed) return NextResponse.json({ code: "sign_failed" }, { status: 500 });
  return NextResponse.json(
    { files: signed.flatMap((s, i) => (s.signedUrl ? [{ name: objects[i].name, url: s.signedUrl }] : [])) },
    { headers: { "cache-control": "no-store" } },
  );
}

/** Removes a registration's files once the registration itself has been deleted. */
export async function DELETE(req: Request, ctx: RouteContext<"/api/admin/documents/[id]">) {
  const { id } = await ctx.params;
  // Walk-in students (std-…) never had uploads.
  if (!DOSSIER_ID_RE.test(id)) return NextResponse.json({ removed: 0 });

  const supabase = supabaseAdmin();
  if (!supabase) return NextResponse.json({ code: "missing_config" }, { status: 503 });
  const denied = await staffOnly(req, supabase);
  if (denied) return denied;

  // Only once the record is gone, so a mistaken call cannot strip a live file.
  const { data: still } = await supabase.from("registrations").select("id").eq("id", id).maybeSingle();
  if (still) return NextResponse.json({ code: "registration_exists" }, { status: 409 });

  const { data: objects, error } = await supabase.storage.from(DOCUMENT_BUCKET).list(id, { limit: 100 });
  if (error) return NextResponse.json({ code: "list_failed" }, { status: 500 });
  if (!objects?.length) return NextResponse.json({ removed: 0 });
  const { error: removeError } = await supabase.storage.from(DOCUMENT_BUCKET).remove(objects.map((o) => `${id}/${o.name}`));
  if (removeError) return NextResponse.json({ code: "remove_failed" }, { status: 500 });
  return NextResponse.json({ removed: objects.length }, { headers: { "cache-control": "no-store" } });
}
