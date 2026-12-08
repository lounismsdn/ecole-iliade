import type { Locale, Localized } from "@/lib/i18n";
import data from "./formations.json";
import newsData from "./news.json";
import testimonialsData from "./testimonials.json";

export type Track = "diplomante" | "qualifiante" | "a-la-carte" | "atelier";
export type Family = "cuisine" | "patisserie" | "accueil" | "bureau" | "securite";

export interface Formation {
  slug: string;
  order: number;
  track: Track;
  family: Family;
  title: Localized;
  shortTitle: Localized;
  summary: Localized;
  duration: Localized;
  durationWeeks: number;
  certification: Localized;
  overview: Localized;
  objectives: Localized<string[]>;
  modules: Localized<string[]>;
  requirements: Localized<string[]>;
  careers: Localized<string[]>;
  image: { src: string; credit: string };
}

export const TRACK_ORDER: Track[] = ["diplomante", "qualifiante", "a-la-carte", "atelier"];

const formations = (data as Formation[]).slice().sort(
  (a, b) => TRACK_ORDER.indexOf(a.track) - TRACK_ORDER.indexOf(b.track) || a.order - b.order,
);

export function getFormations(): Formation[] {
  return formations;
}

export function getFormation(slug: string): Formation | undefined {
  return formations.find((f) => f.slug === slug);
}

export function getFormationsByTrack(): { track: Track; items: Formation[] }[] {
  return TRACK_ORDER.map((track) => ({ track, items: formations.filter((f) => f.track === track) }));
}

export const tr = <T,>(value: Localized<T>, locale: Locale): T => value[locale];

export interface NewsItem {
  id: string;
  date: string;
  title: Localized;
  content: Localized;
  category: Localized;
  imageSource?: string;
}
export const news = newsData as NewsItem[];

export interface Testimonial {
  id: string;
  name: string;
  role: Localized;
  text: Localized;
}
export const testimonials = testimonialsData as Testimonial[];

/** The duration as the course cards set it. Use figureOf(), which follows admin edits. */
/** The duration as the course cards set it: a figure set large, and its unit beside it. */
export const durationFigure: Record<string, { n: string; unit: Localized }> = {
  "cap-cuisine-hoteliere": { n: "12", unit: { fr: "mois + stage", ar: "شهراً + تربص" } },
  "cap-patisserie": { n: "12", unit: { fr: "mois", ar: "شهراً" } },
  "cap-reception": { n: "12", unit: { fr: "mois", ar: "شهراً" } },
  "chef-de-rang": { n: "3", unit: { fr: "mois", ar: "أشهر" } },
  pizzaiolo: { n: "1½", unit: { fr: "mois", ar: "شهر" } },
  viennoiserie: { n: "2", unit: { fr: "mois", ar: "شهر" } },
  chocolaterie: { n: "3", unit: { fr: "semaines", ar: "أسابيع" } },
  informatique: { n: "1½", unit: { fr: "mois", ar: "شهر" } },
  infographie: { n: "2", unit: { fr: "mois", ar: "شهر" } },
  "agent-hse": { n: "3", unit: { fr: "mois", ar: "أشهر" } },
  "cake-design": { n: "1", unit: { fr: "semaine, intensif", ar: "أسبوع مكثف" } },
  "layer-cake": { n: "3", unit: { fr: "jours, intensif", ar: "أيام مكثفة" } },
  barman: { n: "2", unit: { fr: "semaines", ar: "أسبوع" } },
};

const fileDuration = new Map((data as Formation[]).map((f) => [f.slug, f.duration.fr]));

/** Large figure and unit for a course card. Hand-set for the original 13; read from the text once the admin changes it. */
export function figureOf(f: Formation, lang: "fr" | "ar"): { n: string; unit: string } {
  const set = durationFigure[f.slug];
  if (set && fileDuration.get(f.slug) === f.duration.fr) return { n: set.n, unit: set.unit[lang] };
  const m = f.duration[lang].trim().match(/^(d+(?:[.,]d+)?½?|½)s+(.+)$/);
  return m ? { n: m[1], unit: m[2] } : { n: "", unit: f.duration[lang] };
}
