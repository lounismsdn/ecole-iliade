import type { Formation } from "./types";
import { getSupabase } from "./supabase";

/** One row of cms_formations, as the database stores it. */
 
export type Row = Record<string, any>;

const arr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x) => typeof x === "string") : []);
const str = (v: unknown): string => (typeof v === "string" ? v : "");

export function rowToFormation(r: Row): Formation {
  return {
    id: r.id,
    category: r.category,
    title: { fr: str(r.title_fr), ar: str(r.title_ar) },
    shortTitle: { fr: str(r.short_title_fr), ar: str(r.short_title_ar) },
    description: { fr: str(r.description_fr), ar: str(r.description_ar) },
    duration: { fr: str(r.duration_fr), ar: str(r.duration_ar) },
    certification: { fr: str(r.certification_fr), ar: str(r.certification_ar) },
    image: str(r.image),
    image_credit: str(r.image_credit),
    overview: { fr: str(r.overview_fr), ar: str(r.overview_ar) },
    objectives: { fr: arr(r.objectives_fr), ar: arr(r.objectives_ar) },
    modules: { fr: arr(r.modules_fr), ar: arr(r.modules_ar) },
    requirements: { fr: arr(r.requirements_fr), ar: arr(r.requirements_ar) },
    opportunities: { fr: arr(r.opportunities_fr), ar: arr(r.opportunities_ar) },
    price: r.price == null ? 0 : Number(r.price),
    promo_price: r.promo_price == null ? null : Number(r.promo_price),
    status: r.status === "Published" ? "Published" : "Draft",
    display_order: Number(r.display_order) || 0,
    max_students: r.max_students == null ? 20 : Number(r.max_students),
  };
}

export function formationToRow(f: Formation): Row {
  return {
    id: f.id,
    category: f.category,
    title_fr: f.title.fr.trim(),
    title_ar: f.title.ar.trim(),
    short_title_fr: f.shortTitle?.fr.trim() || null,
    short_title_ar: f.shortTitle?.ar.trim() || null,
    description_fr: f.description.fr,
    description_ar: f.description.ar,
    duration_fr: f.duration.fr,
    duration_ar: f.duration.ar,
    certification_fr: f.certification.fr,
    certification_ar: f.certification.ar,
    image: f.image || null,
    image_credit: f.image_credit || null,
    overview_fr: f.overview.fr,
    overview_ar: f.overview.ar,
    objectives_fr: f.objectives.fr,
    objectives_ar: f.objectives.ar,
    modules_fr: f.modules.fr,
    modules_ar: f.modules.ar,
    requirements_fr: f.requirements.fr,
    requirements_ar: f.requirements.ar,
    opportunities_fr: f.opportunities.fr,
    opportunities_ar: f.opportunities.ar,
    price: f.price ?? 0,
    promo_price: f.promo_price ?? null,
    status: f.status ?? "Draft",
    display_order: f.display_order ?? 0,
    max_students: f.max_students ?? 20,
  };
}

/** Site order: by track, then the admin's order inside it. */
const TRACKS = ["diplomante", "qualifiante", "carte", "atelier"];
export const sortFormations = (list: Formation[]) =>
  [...list].sort(
    (a, b) => TRACKS.indexOf(a.category) - TRACKS.indexOf(b.category) || (a.display_order ?? 0) - (b.display_order ?? 0),
  );

export async function loadFormations(): Promise<Formation[] | null> {
  const supabase = getSupabase();
  if (!supabase) return null;
  const { data, error } = await supabase.from("cms_formations").select("*").order("display_order");
  if (error || !data) return null;
  return sortFormations(data.map(rowToFormation));
}

/** "CAP Cuisine hôtelière" → "cap-cuisine-hoteliere": the address of the formation page. */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

async function token(): Promise<string | null> {
  const supabase = getSupabase();
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

/** Ask the public site to show the change now rather than within five minutes. */
export async function refreshSite(): Promise<boolean> {
  const t = await token();
  if (!t) return false;
  try {
    const res = await fetch("/api/revalidate", { method: "POST", headers: { authorization: `Bearer ${t}` } });
    return res.ok;
  } catch {
    return false;
  }
}

/** One line in the history tab. previous/next hold whole rows so a change can be undone. */
export async function logChange(
  action: "INSERT" | "UPDATE" | "DELETE" | "RESTORE",
  table: string,
  id: string,
  previous: Row | null,
  next: Row | null,
) {
  const supabase = getSupabase();
  if (!supabase) return;
  const { data } = await supabase.auth.getUser();
  await supabase.from("cms_audit_logs").insert({
    admin_user: data.user?.email ?? "staff",
    action_type: action,
    target_table: table,
    record_id: id,
    previous_value: previous,
    new_value: next,
  });
}
