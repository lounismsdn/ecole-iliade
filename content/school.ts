import type { Localized } from "@/lib/i18n";

/**
 * Facts about the school. Everything here is confirmed by the owner (2026-11-30)
 * unless `confirmed: false`, in which case the site must not show it.
 */
export const school = {
  name: { fr: "École Iliade", ar: "مدرسة إيلياد" } satisfies Localized,
  tagline: { fr: "Hôtellerie et tourisme", ar: "الفندقة والسياحة" } satisfies Localized,
  domain: "ecoleiliade.com",
  address: {
    fr: "Résidence NUMIDIA, Rue Mahfoudi Fatah, Edimco, Béjaïa 06000",
    ar: "إقامة نوميديا، شارع محفوظي فاتح، إديمكو، بجاية 06000",
  } satisfies Localized,
  city: { fr: "Béjaïa", ar: "بجاية" } satisfies Localized,
  phones: [
    { display: "0542 89 07 03", tel: "+213542890703" },
    { display: "0697 64 89 80", tel: "+213697648980" },
  ],
  whatsapp: { number: "213542890703", display: "0542 89 07 03" },
  email: "contact@ecoleiliade.com",
  hours: { fr: "Du dimanche au jeudi, de 8 h à 17 h", ar: "من الأحد إلى الخميس، من 8:00 إلى 17:00" } satisfies Localized,
  facebook: "https://www.facebook.com/p/%C3%89cole-Iliade-100086708725102/",
  map: {
    lat: 36.7456992,
    lng: 5.0512856,
    embed:
      "https://maps.google.com/maps?q=36.7456992,5.0512856+(%C3%89cole%20Iliade)&t=&z=17&ie=UTF8&iwloc=&output=embed",
    link: "https://maps.app.goo.gl/bFSexf1rWdmVf5kK8",
  },
  registrationFeeDA: 2000,
  /** Not shown until the school confirms (213 vs 2139 in old material). */
  agrement: { value: null as string | null, confirmed: false },
} as const;

/** Proof figures. Only `confirmed` ones render. */
export const proof = [
  { id: "graduates", value: "2 500+", label: { fr: "diplômés", ar: "خريج" }, confirmed: true },
  { id: "trainers", value: "15+", label: { fr: "formateurs", ar: "مكوّن" }, confirmed: true },
  { id: "labs", value: "3", label: { fr: "laboratoires professionnels", ar: "مخابر مهنية" }, confirmed: true },
  { id: "placement", value: "", label: { fr: "taux de placement", ar: "نسبة التوظيف" }, confirmed: false },
] as const;

/** WhatsApp link with a prefilled message. Pass the number from getContact() so admin edits apply. */
export function whatsappLink(text: string, number: string = school.whatsapp.number): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
