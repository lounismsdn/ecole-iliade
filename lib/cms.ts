import "server-only";
import { cache } from "react";
import type { Localized } from "@/lib/i18n";
import {
  TRACK_ORDER,
  getFormations as fileFormations,
  news as fileNews,
  type Formation,
  type NewsItem,
  type Testimonial,
  type Track,
} from "@/content/formations";
import { home } from "@/content/home";
import { school } from "@/content/school";

/**
 * What the admin edits, read by the public site.
 * Every reader falls back to the files in content/ when the database is missing,
 * slow or empty, so the site never shows a blank catalogue.
 * Pages refresh every 5 minutes, and at once when the admin saves (see /api/revalidate).
 */
export const CMS_TAG = "cms";
const REVALIDATE = 300;

async function rows<T>(table: string, query: string): Promise<T[] | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  try {
    const res = await fetch(`${url}/rest/v1/${table}?${query}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: REVALIDATE, tags: [CMS_TAG] },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T[];
  } catch {
    return null;
  }
}

const text = (v: string | null | undefined, fallback: string) => (v && v.trim() ? v : fallback);

/** Image hosts next.config.ts allows. Any other link would show as a broken image, so it falls back. */
const IMAGE_HOSTS = [/^images\.unsplash\.com$/, /\.supabase\.co$/];
function servableImage(src: string | null | undefined): string | null {
  const v = src?.trim();
  if (!v) return null;
  if (v.startsWith("/") && !v.startsWith("//")) return v;
  try {
    const u = new URL(v);
    return u.protocol === "https:" && IMAGE_HOSTS.some((h) => h.test(u.hostname)) ? v : null;
  } catch {
    return null;
  }
}
const list = (v: string[] | null | undefined, fallback: string[]) => (Array.isArray(v) && v.length ? v : fallback);
const pair = (fr: string | null | undefined, ar: string | null | undefined, base: Localized): Localized => ({
  fr: text(fr, base.fr),
  ar: text(ar, base.ar),
});
const pairs = (fr: string[] | null | undefined, ar: string[] | null | undefined, base: Localized<string[]>): Localized<string[]> => ({
  fr: list(fr, base.fr),
  ar: list(ar, base.ar),
});

/* ---------- Formations ---------- */

interface FormationRow {
  id: string;
  category: "diplomante" | "qualifiante" | "carte" | "atelier";
  title_fr: string;
  title_ar: string;
  short_title_fr: string | null;
  short_title_ar: string | null;
  description_fr: string | null;
  description_ar: string | null;
  duration_fr: string | null;
  duration_ar: string | null;
  certification_fr: string | null;
  certification_ar: string | null;
  image: string | null;
  image_credit: string | null;
  overview_fr: string | null;
  overview_ar: string | null;
  objectives_fr: string[] | null;
  objectives_ar: string[] | null;
  modules_fr: string[] | null;
  modules_ar: string[] | null;
  requirements_fr: string[] | null;
  requirements_ar: string[] | null;
  opportunities_fr: string[] | null;
  opportunities_ar: string[] | null;
  display_order: number;
}

const TRACK_OF: Record<FormationRow["category"], Track> = {
  diplomante: "diplomante",
  qualifiante: "qualifiante",
  carte: "a-la-carte",
  atelier: "atelier",
};
const EMPTY: Localized = { fr: "", ar: "" };
const EMPTY_LIST: Localized<string[]> = { fr: [], ar: [] };

function toFormation(r: FormationRow, base?: Formation): Formation {
  const title = pair(r.title_fr, r.title_ar, base?.title ?? EMPTY);
  const image = servableImage(r.image);
  return {
    slug: r.id,
    order: r.display_order,
    track: TRACK_OF[r.category] ?? base?.track ?? "qualifiante",
    family: base?.family ?? "cuisine",
    title,
    shortTitle: pair(r.short_title_fr, r.short_title_ar, base?.shortTitle ?? title),
    summary: pair(r.description_fr, r.description_ar, base?.summary ?? EMPTY),
    duration: pair(r.duration_fr, r.duration_ar, base?.duration ?? EMPTY),
    durationWeeks: base?.durationWeeks ?? 0,
    certification: pair(r.certification_fr, r.certification_ar, base?.certification ?? EMPTY),
    overview: pair(r.overview_fr, r.overview_ar, base?.overview ?? EMPTY),
    objectives: pairs(r.objectives_fr, r.objectives_ar, base?.objectives ?? EMPTY_LIST),
    modules: pairs(r.modules_fr, r.modules_ar, base?.modules ?? EMPTY_LIST),
    requirements: pairs(r.requirements_fr, r.requirements_ar, base?.requirements ?? EMPTY_LIST),
    careers: pairs(r.opportunities_fr, r.opportunities_ar, base?.careers ?? EMPTY_LIST),
    image: {
      src: image ?? base?.image.src ?? "/images/home/hero-service.png",
      credit: text(r.image_credit, image && image !== base?.image.src ? "" : (base?.image.credit ?? "")),
    },
  };
}

const sortFormations = (list: Formation[]) =>
  list.sort((a, b) => TRACK_ORDER.indexOf(a.track) - TRACK_ORDER.indexOf(b.track) || a.order - b.order);

/** Published formations, in the admin's order. Drafts never reach the site. */
export const getFormations = cache(async (): Promise<Formation[]> => {
  const data = await rows<FormationRow>("cms_formations", "select=*&status=eq.Published&order=display_order");
  if (!data?.length) return fileFormations();
  const files = new Map(fileFormations().map((f) => [f.slug, f]));
  return sortFormations(data.filter((r) => r.title_fr || r.title_ar).map((r) => toFormation(r, files.get(r.id))));
});

export async function getFormation(slug: string): Promise<Formation | undefined> {
  return (await getFormations()).find((f) => f.slug === slug);
}

export async function getFormationsByTrack(): Promise<{ track: Track; items: Formation[] }[]> {
  const all = await getFormations();
  return TRACK_ORDER.map((track) => ({ track, items: all.filter((f) => f.track === track) }));
}

/* ---------- News ---------- */

interface NewsRow {
  id: string;
  published_on: string;
  title_fr: string;
  title_ar: string;
  content_fr: string;
  content_ar: string;
  category_fr: string;
  category_ar: string;
  image: string | null;
}

export const getNews = cache(async (): Promise<NewsItem[]> => {
  const data = await rows<NewsRow>("cms_news", "select=*&status=eq.Published&order=published_on.desc");
  if (!data) return [...fileNews].sort((a, b) => b.date.localeCompare(a.date));
  return data.map((n) => ({
    id: n.id,
    date: n.published_on,
    title: { fr: text(n.title_fr, n.title_ar), ar: text(n.title_ar, n.title_fr) },
    content: { fr: text(n.content_fr, n.content_ar), ar: text(n.content_ar, n.content_fr) },
    category: { fr: n.category_fr, ar: n.category_ar },
    imageSource: servableImage(n.image) ?? undefined,
  }));
});

/* ---------- Testimonials ---------- */

interface TestimonialRow {
  id: string;
  student_name: string;
  role_fr: string | null;
  role_ar: string | null;
  testimonial_text_fr: string | null;
  testimonial_text_ar: string | null;
}

const fileTestimonials: Testimonial[] = home.voices.items.map((v, i) => ({ id: `voice-${i}`, name: v.name, role: v.role, text: v.quote }));

/** Approved testimonials only, in the admin's order. */
export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const data = await rows<TestimonialRow>("cms_testimonials", "select=*&approved=eq.true&order=display_order");
  if (!data) return fileTestimonials;
  return data
    .filter((t) => t.testimonial_text_fr || t.testimonial_text_ar)
    .map((t) => ({
      id: t.id,
      name: t.student_name,
      role: { fr: t.role_fr ?? "", ar: t.role_ar ?? "" },
      text: {
        fr: text(t.testimonial_text_fr, t.testimonial_text_ar ?? ""),
        ar: text(t.testimonial_text_ar, t.testimonial_text_fr ?? ""),
      },
    }));
});

/* ---------- Contact details ---------- */

export interface Contact {
  phones: { display: string; tel: string }[];
  whatsapp: { number: string; display: string };
  email: string;
  address: Localized;
  hours: Localized;
  facebook: string;
}

interface ContactValue {
  phone1?: string;
  phone2?: string;
  whatsapp?: string;
  email?: string;
  address_fr?: string;
  address_ar?: string;
  hours_fr?: string;
  hours_ar?: string;
  facebook?: string;
}

/** "0542 89 07 03" → "+213542890703". Returns null for anything that is not an Algerian number. */
export function toTel(display: string): string | null {
  const digits = display.replace(/\D/g, "").replace(/^00/, "");
  if (/^213[5-7]\d{8}$/.test(digits) || /^213[2-4]\d{7}$/.test(digits)) return `+${digits}`;
  if (/^0[5-7]\d{8}$/.test(digits) || /^0[2-4]\d{7}$/.test(digits)) return `+213${digits.slice(1)}`;
  return null;
}

export const staticContact: Contact = {
  phones: [...school.phones],
  whatsapp: { ...school.whatsapp },
  email: school.email,
  address: { ...school.address },
  hours: { ...school.hours },
  facebook: school.facebook,
};

export const getContact = cache(async (): Promise<Contact> => {
  const data = await rows<{ value: ContactValue }>("cms_site_settings", "select=value&key=eq.contact");
  const v = data?.[0]?.value;
  if (!v) return staticContact;
  const phones = [v.phone1, v.phone2]
    .map((p) => (p ? { display: p.trim(), tel: toTel(p) } : null))
    .filter((p): p is { display: string; tel: string } => !!p?.tel);
  const waTel = v.whatsapp ? toTel(v.whatsapp) : null;
  return {
    phones: phones.length ? phones : staticContact.phones,
    whatsapp: waTel ? { number: waTel.slice(1), display: v.whatsapp!.trim() } : staticContact.whatsapp,
    email: text(v.email, staticContact.email),
    address: pair(v.address_fr, v.address_ar, staticContact.address),
    hours: pair(v.hours_fr, v.hours_ar, staticContact.hours),
    facebook: text(v.facebook, staticContact.facebook),
  };
});
