import { brandCard, OG_SIZE } from "@/lib/og";
import { getFormation } from "@/lib/cms";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "École Iliade — formation";

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const f = await getFormation(slug);
  const l = lang === "ar" ? "ar" : "fr";
  if (!f) return brandCard({ title: "École Iliade", kicker: "Béjaïa", facts: [] });
  if (l === "ar") {
    // Short Arabic phrases only: the OG renderer has no bidi and mis-measures joined words.
    return brandCard({ title: f.shortTitle.ar, kicker: "مدرسة إيلياد · بجاية", facts: [f.duration.ar], rtl: true });
  }
  return brandCard({
    title: f.title.fr,
    kicker: "École Iliade · Béjaïa · agréée par l'État",
    facts: [f.duration.fr, f.certification.fr],
  });
}
