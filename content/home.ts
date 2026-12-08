import type { Localized } from "@/lib/i18n";

/**
 * Homepage copy. Every fact comes from content/school.ts, content/ecole.ts,
 * content/formations.json or the testimonials the owner confirmed as real.
 */
export const home = {
  meta: {
    title: {
      fr: "École Iliade : école d’hôtellerie et de cuisine à Béjaïa",
      ar: "مدرسة إيلياد: مدرسة الفندقة والطبخ في بجاية",
    } satisfies Localized,
  },
  hero: {
    /** Headline: a fixed lead, then the last line typed and erased word by word. */
    titleLead: { fr: "Votre métier commence", ar: "مهنتك تبدأ" } satisfies Localized,
    titleWords: {
      fr: ["en cuisine", "en pâtisserie", "à la réception", "en salle", "au four à pizza"],
      ar: ["في المطبخ", "في مخبر الحلويات", "في الاستقبال", "في القاعة", "أمام فرن البيتزا"],
    } satisfies Localized<string[]>,
    /** What screen readers and search engines read as the heading. */
    titleFull: {
      fr: "Votre métier commence en cuisine, en pâtisserie, à la réception, en salle ou au four à pizza, à Béjaïa",
      ar: "مهنتك تبدأ في المطبخ أو في مخبر الحلويات أو في الاستقبال أو في القاعة أو أمام فرن البيتزا، ببجاية",
    } satisfies Localized,
    text: {
      fr: "Treize formations à Béjaïa, de l’atelier de trois jours au CAP.",
      ar: "ثلاثة عشر تكويناً في بجاية، من ورشة لثلاثة أيام إلى شهادة الكفاءة المهنية.",
    } satisfies Localized,
    cta: { fr: "Commencer mon inscription", ar: "ابدأ تسجيلك" } satisfies Localized,
    note: {
      fr: "Le dossier se remplit en ligne, puis l’école vous rappelle pour fixer un rendez-vous.",
      ar: "تملأ الملف عبر الإنترنت، ثم تتصل بك المدرسة لتحديد موعد.",
    } satisfies Localized,
    secondary: { fr: "Voir les formations", ar: "تصفّح التكوينات" } satisfies Localized,
    /** The line beside the button: the confirmed graduate figure and the state approval. */
    trust: {
      main: { fr: "Plus de 2 500 diplômés", ar: "أكثر من 2500 خريج" } satisfies Localized,
      sub: { fr: "Établissement agréé par l’État", ar: "مؤسسة معتمدة من الدولة" } satisfies Localized,
    },
    /** Two guarantees, then two of the confirmed figures in content/school.ts (values come from there). */
    guarantees: [
      { value: { fr: "Agréé", ar: "معتمدة" }, label: { fr: "par l’État", ar: "من طرف الدولة" } },
      {
        value: { fr: "CAP", ar: "شهادة دولة" },
        label: { fr: "diplôme d’État en douze mois", ar: "الكفاءة المهنية في اثني عشر شهراً" },
      },
    ] satisfies { value: Localized; label: Localized }[],
    figureLabels: {
      graduates: { fr: "diplômés", ar: "خريج" },
      trainers: { fr: "formateurs du métier", ar: "مكوّناً من أهل المهنة" },
    } satisfies Record<string, Localized>,
    credit: { fr: "Illustrations, en attendant les photos de l’école", ar: "صور توضيحية، في انتظار صور المدرسة" } satisfies Localized,
  },
  intro: {
    statement: {
      fr: "On apprend ici comme on travaille dans un hôtel : en cuisine, au laboratoire et à la réception, aux côtés de formateurs du métier.",
      ar: "نتعلّم هنا كما نعمل في الفندق: في المطبخ، في المخبر وفي الاستقبال، إلى جانب مكوّنين من أهل المهنة.",
    } satisfies Localized,
  },
  carte: {
    title: { fr: "Nos formations", ar: "تكويناتنا" } satisfies Localized,
    text: {
      fr: "Chaque formation se termine par un diplôme ou une attestation. Touchez-en une pour lire le programme.",
      ar: "كل تكوين يُختَم بشهادة أو إفادة. اضغط على أحدها لقراءة البرنامج.",
    } satisfies Localized,
    filters: {
      all: { fr: "Toutes", ar: "الكل" } satisfies Localized,
      diplomante: { fr: "CAP", ar: "شهادة الكفاءة" } satisfies Localized,
      qualifiante: { fr: "Qualifiantes", ar: "تأهيلية" } satisfies Localized,
      "a-la-carte": { fr: "À la carte", ar: "حسب الطلب" } satisfies Localized,
      atelier: { fr: "Ateliers", ar: "ورشات" } satisfies Localized,
    },
    filterBy: { fr: "Filtrer les formations", ar: "تصفية التكوينات" } satisfies Localized,
    count: { fr: "{n} formations affichées", ar: "عدد التكوينات المعروضة: {n}" } satisfies Localized,
    prev: { fr: "Formations précédentes", ar: "التكوينات السابقة" } satisfies Localized,
    next: { fr: "Formations suivantes", ar: "التكوينات التالية" } satisfies Localized,
  },
  admission: {
    title: { fr: "S’inscrire en quatre étapes", ar: "التسجيل في أربع خطوات" } satisfies Localized,
    text: {
      fr: "L’inscription commence en ligne et se termine à l’école, avec votre dossier papier.",
      ar: "يبدأ التسجيل عبر الإنترنت وينتهي في المدرسة، بملفك الورقي.",
    } satisfies Localized,
    steps: [
      {
        title: { fr: "Choisissez une formation", ar: "اختر تكويناً" },
        text: {
          fr: "Lisez le programme, la durée et les conditions d’accès sur la page de la formation.",
          ar: "اقرأ البرنامج والمدة وشروط الالتحاق في صفحة التكوين.",
        },
      },
      {
        title: { fr: "Remplissez le dossier en ligne", ar: "املأ الملف عبر الإنترنت" },
        text: {
          fr: "Identité, niveau d’études et documents. Vous recevez aussitôt un numéro de dossier.",
          ar: "الهوية، المستوى الدراسي والوثائق. تحصل فوراً على رقم ملفك.",
        },
      },
      {
        title: { fr: "L’école vous contacte", ar: "المدرسة تتصل بك" },
        text: {
          fr: "Par téléphone ou sur WhatsApp, pour fixer un rendez-vous.",
          ar: "عبر الهاتف أو واتساب، لتحديد موعد.",
        },
      },
      {
        title: { fr: "Venez avec votre dossier", ar: "تعال بملفك" },
        text: {
          fr: "Apportez les documents et les frais d’inscription, 2 000 DA. Votre place est alors confirmée.",
          ar: "أحضر الوثائق وحقوق التسجيل، 2000 دج. عندها يتأكد مكانك.",
        },
      },
    ] satisfies { title: Localized; text: Localized }[],
  },
  labs: {
    link: { fr: "Découvrir l’école", ar: "اكتشف المدرسة" } satisfies Localized,
  },
  voices: {
    title: { fr: "Ils ont appris ici", ar: "تعلّموا هنا" } satisfies Localized,
    items: [
      {
        name: "Karim Benali",
        role: { fr: "Diplômé en cuisine hôtelière, chef cuisinier", ar: "خريج الطبخ الفندقي، رئيس طهاة حالياً" },
        quote: {
          fr: "Les ateliers pratiques m’ont donné la confiance nécessaire et les formateurs […] m’ont transmis la rigueur. J’ai trouvé mon travail de chef de partie immédiatement après mon stage.",
          ar: "التكوين التطبيقي والتدريبات اليومية منحتني ثقة مطلقة بالنفس. المكونون مهنيون رائعون علمونا الانضباط والصرامة الفندقية، وحصلت على وظيفتي في مطعم شهير عقب انتهاء التربص.",
        },
      },
      {
        name: "Amel Mansouri",
        role: { fr: "Diplômée en pâtisserie, créatrice d’un atelier sucré", ar: "خريجة الحلويات، صاحبة محل حلويات خاص" },
        quote: {
          fr: "En plus d’apprendre les bases du CAP, j’ai pu me perfectionner lors des ateliers de cake design. Aujourd’hui, j’ai ma propre entreprise de gâteaux d’exception de chez moi.",
          ar: "لم نتعلم فقط أساسيات تخصص الحلويات بل احترفنا معهم الديكور العصري وتزيين كعكات المناسبات. اليوم أملك اسمي التجاري ومشروعي الخاص.",
        },
      },
      {
        name: "Yacine Merari",
        role: { fr: "Ancien élève du CAP Réception, agent de conciergerie", ar: "خريج الاستقبال الفندقي، موظف استقبال" },
        quote: {
          fr: "Les cours sur les logiciels hôteliers et le jeu de rôle en conditions d’accueil réelles ont fait toute la différence lors de mes entretiens d’embauche.",
          ar: "دروس برمجيات الاستقبال ومحاكاة العلاقات مع الزبائن بالمدرسة صنعت الفارق التام لي في مقابلات التوظيف بالفنادق الكبرى.",
        },
      },
    ] satisfies { name: string; role: Localized; quote: Localized }[],
  },
  faq: {
    title: { fr: "Questions fréquentes", ar: "أسئلة شائعة" } satisfies Localized,
    aside: {
      fr: "Une autre question ? L’école répond sur WhatsApp, du dimanche au jeudi.",
      ar: "سؤال آخر؟ تجيبك المدرسة عبر واتساب، من الأحد إلى الخميس.",
    } satisfies Localized,
    items: [
      {
        q: { fr: "Quel niveau faut-il pour s’inscrire ?", ar: "ما المستوى المطلوب للتسجيل؟" },
        a: {
          fr: "Cela dépend de la formation. Les CAP demandent un niveau d’enseignement moyen ou secondaire selon le métier. Plusieurs formations courtes, comme pizzaiolo, chocolaterie ou layer cake, sont ouvertes sans diplôme. Les conditions figurent sur la page de chaque formation.",
          ar: "يختلف ذلك حسب التكوين. تتطلب شهادات الكفاءة المهنية مستوى التعليم المتوسط أو الثانوي حسب المهنة. وعدة تكوينات قصيرة، مثل صناعة البيتزا والشوكولاتة وكعكة الطبقات، مفتوحة دون شهادة. الشروط مذكورة في صفحة كل تكوين.",
        },
      },
      {
        q: { fr: "Le diplôme est-il reconnu ?", ar: "هل الشهادة معترف بها؟" },
        a: {
          fr: "Les formations diplômantes mènent au CAP, un diplôme d’État. Les formations courtes délivrent un certificat ou une attestation.",
          ar: "تؤدي التكوينات بشهادة إلى شهادة الكفاءة المهنية، وهي شهادة دولة. وتمنح التكوينات القصيرة شهادة تأهيل أو إفادة.",
        },
      },
      {
        q: { fr: "Quels documents faut-il fournir ?", ar: "ما الوثائق المطلوبة؟" },
        a: { fr: "", ar: "" },
        documents: true,
      },
      {
        q: { fr: "Combien coûtent les frais d’inscription ?", ar: "كم هي حقوق التسجيل؟" },
        a: {
          fr: "Les frais d’inscription sont de 2 000 DA. Le tarif de chaque formation vous est donné à l’école ou sur WhatsApp.",
          ar: "حقوق التسجيل 2000 دج. يُقدَّم لك سعر كل تكوين في المدرسة أو عبر واتساب.",
        },
      },
      {
        q: { fr: "Peut-on visiter l’école avant de s’inscrire ?", ar: "هل يمكن زيارة المدرسة قبل التسجيل؟" },
        a: {
          fr: "Oui. L’école vous reçoit du dimanche au jeudi, de 8 h à 17 h, résidence Numidia, à Edimco.",
          ar: "نعم. تستقبلكم المدرسة من الأحد إلى الخميس، من 8:00 إلى 17:00، بإقامة نوميديا في إديمكو.",
        },
      },
      {
        q: { fr: "L’école aide-t-elle à trouver un stage ?", ar: "هل تساعد المدرسة في إيجاد تربص؟" },
        a: {
          fr: "Oui. L’école aide à trouver un stage en hôtel ou en restaurant et accompagne les élèves dans leurs premières démarches.",
          ar: "نعم. تساعد المدرسة في إيجاد تربص في فندق أو مطعم وترافق المتكوّنين في خطواتهم الأولى.",
        },
      },
    ] as { q: Localized; a: Localized; documents?: boolean }[],
  },
  visit: {
    title: { fr: "Venir à l’école", ar: "زيارة المدرسة" } satisfies Localized,
    address: { fr: "Adresse", ar: "العنوان" } satisfies Localized,
    hours: { fr: "Horaires", ar: "أوقات الاستقبال" } satisfies Localized,
    phone: { fr: "Téléphone", ar: "الهاتف" } satisfies Localized,
    email: { fr: "E-mail", ar: "البريد الإلكتروني" } satisfies Localized,
    route: { fr: "Ouvrir l’itinéraire", ar: "افتح المسار" } satisfies Localized,
    map: {
      show: { fr: "Afficher la carte", ar: "اعرض الخريطة" } satisfies Localized,
      open: { fr: "Ouvrir dans Google Maps", ar: "افتح في خرائط Google" } satisfies Localized,
      title: { fr: "Plan d’accès à l’École Iliade", ar: "خريطة الوصول إلى مدرسة إيلياد" } satisfies Localized,
    },
  },
};
