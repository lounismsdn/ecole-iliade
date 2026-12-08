// Types carried over from the old Vite app (Archive/Laformatik version/src/types.ts),
// kept as-is so the ported admin and CMS compile unchanged.
export type Language = "fr" | "ar";

export interface Formation {
  id: string;
  category: "diplomante" | "qualifiante" | "carte" | "atelier";
  title: Record<Language, string>;
  description: Record<Language, string>;
  duration: Record<Language, string>;
  certification: Record<Language, string>;
  image: string;
  overview: Record<Language, string>;
  objectives: Record<Language, string[]>;
  modules: Record<Language, string[]>;
  requirements: Record<Language, string[]>;
  opportunities: Record<Language, string[]>;
  price?: number;
  promo_price?: number | null;
  status?: "Draft" | "Published";
  video_url?: string;
  /** Fields the new site shows; stored in cms_formations. */
  shortTitle?: Record<Language, string>;
  display_order?: number;
  max_students?: number;
  image_credit?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: Record<Language, string>;
  avatar: string;
  text: Record<Language, string>;
  rating: number;
}
