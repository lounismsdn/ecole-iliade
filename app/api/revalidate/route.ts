import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CMS_TAG } from "@/lib/cms";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Called by the admin after each save, so the public pages show the change at once
 * instead of within five minutes. Only signed-in staff (a row in "profiles") may call it.
 */
export async function POST(req: Request) {
  const supabase = supabaseAdmin();
  if (!supabase) return NextResponse.json({ code: "missing_config" }, { status: 503 });

  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return NextResponse.json({ code: "unauthorized" }, { status: 401 });
  const { data: auth } = await supabase.auth.getUser(token);
  if (!auth.user) return NextResponse.json({ code: "unauthorized" }, { status: 401 });
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", auth.user.id).maybeSingle();
  if (!profile) return NextResponse.json({ code: "forbidden" }, { status: 403 });

  revalidateTag(CMS_TAG, { expire: 0 });
  return NextResponse.json({ revalidated: true }, { headers: { "cache-control": "no-store" } });
}
