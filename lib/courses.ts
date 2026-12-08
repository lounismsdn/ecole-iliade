import { figureOf, type Formation } from "@/content/formations";
import { href, type Locale } from "@/lib/i18n";
import type { Course } from "@/components/ui/CourseCard";

/** A formation as the course cards show it, in one language. */
export function toCourse(f: Formation, lang: Locale): Course {
  return {
    slug: f.slug,
    track: f.track,
    title: f.title[lang],
    certification: f.certification[lang],
    duration: f.duration[lang],
    figure: figureOf(f, lang),
    image: f.image.src,
    href: href(lang, `/formations/${f.slug}`),
  };
}
