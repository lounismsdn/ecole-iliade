// The admin's starting data, derived from the website's own content files
// so there is one source of truth. Supabase rows replace it once loaded.
import { getFormations } from "@/content/formations";
import testimonialsData from "@/content/testimonials.json";
import type { Formation, Testimonial } from "./types";

const CATEGORY: Record<string, Formation["category"]> = {
  diplomante: "diplomante",
  qualifiante: "qualifiante",
  "a-la-carte": "carte",
  atelier: "atelier",
};

export const formations: Formation[] = getFormations().map((f) => ({
  id: f.slug,
  category: CATEGORY[f.track],
  title: f.title,
  description: f.summary,
  duration: f.duration,
  certification: f.certification,
  image: f.image.src,
  overview: f.overview,
  objectives: f.objectives,
  modules: f.modules,
  requirements: f.requirements,
  opportunities: f.careers,
  status: "Published",
}));

export const testimonials: Testimonial[] = (
  testimonialsData as { id: string; name: string; role: Record<"fr" | "ar", string>; text: Record<"fr" | "ar", string> }[]
).map((t) => ({ ...t, avatar: "", rating: 5 }));
