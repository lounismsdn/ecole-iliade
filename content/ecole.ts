import type { Localized } from "@/lib/i18n";

/** Content for /ecole, rewritten plainly from the previous site's About page (no unconfirmed figures). */
export const ecole = {
  title: { fr: "Une école de métier, à Béjaïa.", ar: "مدرسة حِرَف، في بجاية." } satisfies Localized,
  lede: {
    fr: "Une école agréée par l’État. On y apprend la cuisine, la pâtisserie et l’accueil au poste de travail, avec des formateurs du métier.",
    ar: "مدرسة معتمدة من الدولة. نتعلّم فيها الطبخ والحلويات والاستقبال في موقع العمل، مع مكوّنين من أهل المهنة.",
  } satisfies Localized,
  labsTitle: { fr: "Trois laboratoires, trois métiers.", ar: "ثلاثة مخابر، ثلاث مهن." } satisfies Localized,
  labs: [
    {
      id: "cuisine",
      title: { fr: "La cuisine pédagogique", ar: "المطبخ البيداغوجي" },
      text: {
        fr: "Une cuisine organisée comme celle d’un hôtel : pianos de cuisson en inox, fours professionnels et un poste de travail par élève, pour travailler seul dès le premier jour.",
        ar: "مطبخ منظّم مثل مطبخ الفندق: مواقد طهي من الفولاذ، أفران احترافية، ومحطة عمل لكل متكوّن ليعمل بنفسه منذ اليوم الأول.",
      },
      image: "/images/formations/cap-cuisine-hoteliere.png",
    },
    {
      id: "patisserie",
      title: { fr: "Le laboratoire de pâtisserie", ar: "مخبر الحلويات" },
      text: {
        fr: "Pâtes de base, crèmes, chocolat, entremets : le laboratoire où l’on apprend la précision des pesées et la régularité du geste.",
        ar: "العجائن الأساسية، الكريمات، الشوكولاتة والحلويات العصرية: المخبر الذي نتعلم فيه دقة المقادير وثبات الحركة.",
      },
      image: "/images/formations/cap-patisserie.png",
    },
    {
      id: "accueil",
      title: { fr: "L’espace réception et service", ar: "فضاء الاستقبال والخدمة" },
      text: {
        fr: "Un comptoir d’accueil et des tables dressées pour s’exercer à recevoir un client, gérer une réservation et assurer le service en salle.",
        ar: "مكتب استقبال وطاولات مجهزة للتدرب على استقبال الزبون، تسيير الحجوزات وتقديم الخدمة في القاعة.",
      },
      image: "/images/formations/cap-reception.png",
    },
  ],
  approachTitle: { fr: "Comment on apprend ici.", ar: "كيف نتعلم هنا." } satisfies Localized,
  approach: [
    {
      title: { fr: "Le geste d’abord", ar: "الحركة أولاً" },
      text: {
        fr: "La plus grande partie du temps se passe en laboratoire, avec de vrais produits, sous le regard d’un formateur du métier.",
        ar: "يُقضى معظم الوقت في المخبر، بمواد حقيقية، تحت إشراف مكوّن من أهل المهنة.",
      },
    },
    {
      title: { fr: "Un diplôme reconnu", ar: "شهادة معترف بها" },
      text: {
        fr: "Les formations diplômantes mènent au CAP, un diplôme d’État. Les formations courtes délivrent un certificat ou une attestation.",
        ar: "تؤدي التكوينات بشهادة إلى شهادة الكفاءة المهنية، وهي شهادة معترف بها من الدولة. وتمنح التكوينات القصيرة شهادة تأهيل أو إفادة.",
      },
    },
    {
      title: { fr: "Le stage, puis l’emploi", ar: "التربص ثم العمل" },
      text: {
        fr: "L’école aide à trouver un stage en hôtel ou en restaurant et accompagne les élèves dans leurs premières démarches.",
        ar: "تساعد المدرسة في إيجاد تربص في فندق أو مطعم وترافق المتكوّنين في خطواتهم الأولى.",
      },
    },
  ],
  valuesTitle: { fr: "Ce qu’on attend en cuisine, on l’attend ici.", ar: "ما يُطلب في المطبخ، نطلبه هنا." } satisfies Localized,
  values: [
    { title: { fr: "Rigueur", ar: "الصرامة" }, text: { fr: "Ponctualité, tenue, propreté du poste.", ar: "الالتزام بالمواعيد، الهندام ونظافة محطة العمل." } },
    { title: { fr: "Précision", ar: "الدقة" }, text: { fr: "Le détail fait la différence dans l’assiette comme à l’accueil.", ar: "التفاصيل تصنع الفرق في الطبق كما في الاستقبال." } },
    { title: { fr: "Respect", ar: "الاحترام" }, text: { fr: "Le travail en brigade repose sur l’équipe.", ar: "العمل في الفريق أساس المطبخ والفندق." } },
    { title: { fr: "Hygiène", ar: "النظافة" }, text: { fr: "Les règles HACCP s’apprennent dès le premier jour.", ar: "قواعد النظافة الغذائية (HACCP) تُتعلَّم منذ اليوم الأول." } },
    { title: { fr: "Transmission", ar: "النقل" }, text: { fr: "Le métier se transmet du formateur à l’élève, geste après geste.", ar: "تنتقل الحرفة من المكوّن إلى المتكوّن، حركة بعد حركة." } },
  ],
  commitmentsTitle: { fr: "Nos engagements", ar: "التزاماتنا" } satisfies Localized,
  commitments: [
    { fr: "Des formations agréées par l’État.", ar: "تكوينات معتمدة من الدولة." },
    { fr: "Des matières premières fournies pour chaque séance pratique.", ar: "مواد أولية متوفرة لكل حصة تطبيقية." },
    { fr: "Des groupes restreints, pour que chaque élève soit suivi.", ar: "أفواج محدودة العدد لمتابعة كل متكوّن." },
    { fr: "Un accompagnement pour trouver un stage.", ar: "مرافقة في البحث عن تربص." },
  ] satisfies Localized[],
  ctaTitle: { fr: "Venez voir les laboratoires.", ar: "تعال وشاهد المخابر." } satisfies Localized,
  ctaText: {
    fr: "L’école vous reçoit du dimanche au jeudi. Inscrivez-vous en ligne ou écrivez-nous pour une visite.",
    ar: "تستقبلكم المدرسة من الأحد إلى الخميس. سجّل عبر الإنترنت أو راسلنا لزيارة المدرسة.",
  } satisfies Localized,
};
