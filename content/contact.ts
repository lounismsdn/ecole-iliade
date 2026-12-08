import type { Localized } from "@/lib/i18n";

/** Words for the Contact page. Facts (numbers, address, hours) come from school.ts. */
export const contact = {
  meta: { fr: "Contact", ar: "اتصل بنا" } satisfies Localized,
  title: { fr: "Nous contacter.", ar: "تواصل معنا." } satisfies Localized,
  lede: {
    fr: "Le secrétariat répond au téléphone et sur WhatsApp. Vous pouvez aussi passer à l’école, sans rendez-vous.",
    ar: "يرد المكتب على الهاتف وعبر واتساب. ويمكنكم أيضاً زيارة المدرسة دون موعد مسبق.",
  } satisfies Localized,

  waysTitle: { fr: "Le plus simple", ar: "الأسهل" } satisfies Localized,
  ways: {
    whatsapp: { fr: "Écrire sur WhatsApp", ar: "راسلنا عبر واتساب" } satisfies Localized,
    call: { fr: "Appeler le secrétariat", ar: "اتصل بالمكتب" } satisfies Localized,
    callOther: { fr: "Autre numéro", ar: "رقم آخر" } satisfies Localized,
    email: { fr: "Envoyer un e-mail", ar: "أرسل بريداً إلكترونياً" } satisfies Localized,
    route: { fr: "Itinéraire", ar: "الاتجاهات" } satisfies Localized,
    routeValue: { fr: "Résidence NUMIDIA, Edimco", ar: "إقامة نوميديا، إديمكو" } satisfies Localized,
    facebook: { fr: "Page Facebook", ar: "صفحة فيسبوك" } satisfies Localized,
  },

  visitTitle: { fr: "Venir à l’école", ar: "زيارة المدرسة" } satisfies Localized,
  address: { fr: "Adresse", ar: "العنوان" } satisfies Localized,
  hours: { fr: "Horaires", ar: "التوقيت" } satisfies Localized,
  week: [
    { days: { fr: "Du dimanche au jeudi", ar: "من الأحد إلى الخميس" }, time: { fr: "8 h à 17 h", ar: "8:00 إلى 17:00" } },
    { days: { fr: "Vendredi et samedi", ar: "الجمعة والسبت" }, time: { fr: "Fermé", ar: "مغلق" } },
  ] satisfies { days: Localized; time: Localized }[],
  status: {
    open: { fr: "Ouvert maintenant, jusqu’à 17 h", ar: "مفتوح الآن حتى الساعة 17:00" },
    today: { fr: "Fermé. Ouvre aujourd’hui à 8 h", ar: "مغلق. يفتح اليوم على الساعة 8:00" },
    tomorrow: { fr: "Fermé. Ouvre demain à 8 h", ar: "مغلق. يفتح غداً على الساعة 8:00" },
    sunday: { fr: "Fermé. Ouvre dimanche à 8 h", ar: "مغلق. يفتح يوم الأحد على الساعة 8:00" },
  },
  map: {
    show: { fr: "Afficher la carte", ar: "عرض الخريطة" } satisfies Localized,
    open: { fr: "Ouvrir dans Google Maps", ar: "فتح في خرائط Google" } satisfies Localized,
    title: { fr: "Plan d’accès à l’École Iliade, Béjaïa", ar: "خريطة الوصول إلى مدرسة إيلياد، بجاية" } satisfies Localized,
  },

  form: {
    title: { fr: "Une question ?", ar: "لديك سؤال؟" } satisfies Localized,
    text: {
      fr: "Écrivez-la ici. Elle s’ouvre dans WhatsApp, prête à envoyer au secrétariat.",
      ar: "اكتبه هنا. سيُفتح في واتساب جاهزاً للإرسال إلى المكتب.",
    } satisfies Localized,
    name: { fr: "Votre nom (facultatif)", ar: "اسمك (اختياري)" } satisfies Localized,
    message: { fr: "Votre message", ar: "رسالتك" } satisfies Localized,
    placeholder: {
      fr: "Par exemple : quelles sont les dates de la prochaine rentrée en pâtisserie ?",
      ar: "مثلاً: ما هو موعد الدخول القادم في تخصص الحلويات؟",
    } satisfies Localized,
    send: { fr: "Envoyer sur WhatsApp", ar: "أرسل عبر واتساب" } satisfies Localized,
    intro: { fr: "Bonjour École Iliade,", ar: "مرحباً مدرسة إيلياد،" } satisfies Localized,
  },
  apply: {
    text: { fr: "Vous savez déjà quelle formation vous voulez ?", ar: "هل اخترت تكوينك بالفعل؟" } satisfies Localized,
  },
};
