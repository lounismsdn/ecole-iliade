import { brandCard, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "École Iliade — Hôtellerie et tourisme, Béjaïa";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang === "ar") {
    return brandCard({
      title: "الفندقة والسياحة",
      kicker: "مدرسة إيلياد · بجاية",
      facts: ["13 تكويناً", "3 مخابر"],
      rtl: true,
    });
  }
  return brandCard({
    title: "Hôtellerie, cuisine, pâtisserie. À Béjaïa.",
    kicker: "École Iliade · établissement agréé par l'État",
    facts: ["CAP — diplôme d'État", "13 formations", "3 laboratoires"],
  });
}
