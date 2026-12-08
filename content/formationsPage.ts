import type { Localized } from "@/lib/i18n";

/** Copy for the Formations page that the shared dictionary does not already hold. */
export const formationsPage = {
  home: { fr: "Accueil", ar: "الرئيسية" } satisfies Localized,
  crumbs: { fr: "Fil d’Ariane", ar: "مسار التصفح" } satisfies Localized,
  illustration: { fr: "Illustration, en attendant les photos de l’école", ar: "صورة توضيحية، في انتظار صور المدرسة" } satisfies Localized,
  tracksNav: { fr: "Aller à un parcours", ar: "انتقل إلى مسار" } satisfies Localized,
  short: {
    diplomante: { fr: "CAP", ar: "شهادة الكفاءة" },
    qualifiante: { fr: "Qualifiantes", ar: "تأهيلية" },
    "a-la-carte": { fr: "À la carte", ar: "حسب الطلب" },
    atelier: { fr: "Ateliers", ar: "ورشات" },
  } satisfies Record<string, Localized>,
  help: {
    title: { fr: "Vous hésitez entre deux formations ?", ar: "تتردد بين تكوينين؟" } satisfies Localized,
    text: {
      fr: "Écrivez-nous sur WhatsApp ou passez à l’école, du dimanche au jeudi. On vous aide à choisir selon votre niveau et votre projet.",
      ar: "راسلونا عبر واتساب أو زوروا المدرسة من الأحد إلى الخميس. نساعدكم على الاختيار حسب مستواكم ومشروعكم.",
    } satisfies Localized,
  },
};
