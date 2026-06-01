import { Formation, NewsItem, Testimonial, TrustBadgeItem } from './types';

export const trustBadges: TrustBadgeItem[] = [
  {
    id: 'badge-1',
    iconName: 'Award',
    title: {
      fr: 'École agréée par l’État',
      ar: 'مدرسة معتمدة من الدولة'
    },
    description: {
      fr: 'Une accréditation officielle assurant la qualité de l’enseignement.',
      ar: 'اعتماد رسمي يضمن جودة ومصداقية التكوين المقدم.'
    }
  },
  {
    id: 'badge-2',
    iconName: 'FileCheck',
    title: {
      fr: 'Diplômes reconnus',
      ar: 'شهادات معترف بها'
    },
    description: {
      fr: 'Des diplômes et certificats valorisés sur le marché de l’emploi.',
      ar: 'شهادات معتمدة تفتح لك آفاق التشغيل والنجاح المهني.'
    }
  },
  {
    id: 'badge-3',
    iconName: 'Briefcase',
    title: {
      fr: 'Formation pratique',
      ar: 'تكوين تطبيقي'
    },
    description: {
      fr: 'Des ateliers professionnels avec des mises en situation réelles.',
      ar: 'تدريبات وورشات عمل تطبيقية تحاكي الواقع المهني.'
    }
  },
  {
    id: 'badge-4',
    iconName: 'Users',
    title: {
      fr: 'Encadrement professionnel',
      ar: 'إشراف وتأطير محترف'
    },
    description: {
      fr: 'Des formateurs hautement qualifiés et actifs dans le secteur.',
      ar: 'أساتذة ومكونون ذوو خبرة ميدانية واسعة في قطاع الخدمات.'
    }
  },
  {
    id: 'badge-5',
    iconName: 'GraduationCap',
    title: {
      fr: 'Insertion professionnelle',
      ar: 'فرص إدماج مهني'
    },
    description: {
      fr: 'Accompagnement, partenariat d’excellence et stages pratiques en entreprise.',
      ar: 'مرافقة مستمرة وتدريبات ميدانية لتسهيل ولوج سوق العمل.'
    }
  }
];

export const formations: Formation[] = [
  {
    id: 'cap-cuisine-hoteliere',
    category: 'diplomante',
    title: {
      fr: 'CAP Cuisine Hôtelière',
      ar: 'شهادة الكفاءة: الطبخ الفندقي'
    },
    description: {
      fr: 'Apprenez les techniques professionnelles de cuisine moderne et traditionnelle.',
      ar: 'تعلم التقنيات الاحترافية للطبخ العصري والتقليدي في أرقى المطابخ.'
    },
    duration: {
      fr: '12 Mois + Stage',
      ar: '12 شهراً + تربص تطبيقي'
    },
    certification: {
      fr: 'Diplôme d’État (CAP)',
      ar: 'شهادة كفاءة مهنية معتمدة'
    },
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'La formation CAP Cuisine Hôtelière permet aux étudiants d’acquérir les compétences essentielles pour travailler dans le domaine de la restauration professionnelle.',
      ar: 'تتيح شهادة الكفاءة المهنية في الطبخ الفندقي للطلاب اكتساب المهارات الأساسية للعمل في مجال المطاعم والمطبخ الاحترافي.'
    },
    objectives: {
      fr: [
        'Maîtriser les techniques culinaires de base et avancées.',
        'Comprendre et appliquer rigoureusement les normes d’hygiène et de sécurité alimentaire (HACCP).',
        'Développer le sens de l’organisation, la discipline et la rapidité en cuisine.',
        'Préparer de manière autonome des plats professionnels de haute qualité.'
      ],
      ar: [
        'التحكم الكامل في تقنيات الطبخ والطهي الأساسية والمتقدمة.',
        'فهم وتطبيق معايير النظافة والسلامة الغذائية بكل صرامة.',
        'تطوير مهارات التنظيم والسرعة والانضباط داخل المطبخ الاحترافي.',
        'تحضير وتقديم أطباق راقية بمستويات احترافية عالية بشكل مستقل.'
      ]
    },
    modules: {
      fr: [
        'Techniques de base (Découpages, fonds, liaisons)',
        'Cuisine traditionnelle de terroir',
        'Cuisine moderne et gastronomique internationale',
        'Hygiène et sécurité alimentaire',
        'Gestion, économie de matière et gestion des stocks',
        'Stage pratique en établissement hôtelier de renom'
      ],
      ar: [
        'التقنيات والمبادئ الأساسية (طرق التقطيع، الأسس والصلصات)',
        'الطبخ التقليدي والمحلي الأصيل',
        'الطبخ العصري والعالمي الفاخر',
        'قواعد النظافة والصحة والسلامة الغذائية',
        'تسيير المطبخ وإدارة المخزون والمواد الأولية',
        'تربص تطبيقي ميداني في مؤسسات فندقية كبرى'
      ]
    },
    requirements: {
      fr: [
        'Niveau scolaire minimum requis.',
        'Motivation, rigueur et sérieux.',
        'Sensibilité à la gastronomie et de l’engagement physique.'
      ],
      ar: [
        'المستوى الدراسي الأدنى المطلوب للالتحاق.',
        'الشغف، الجدية والالتزام والانضباط.',
        'الاستعداد البدني والاهتمام بالفنون والذوق الجمالي.'
      ]
    },
    opportunities: {
      fr: [
        'Commis de cuisine hôtelière',
        'Chef de partie qualifié',
        'Cuisinier dans la restauration moderne',
        'Restaurateur indépendant / Entrepreneur culinaire',
        'Emploi en Hôtel ou en Entreprise de restauration'
      ],
      ar: [
        'مساعد طباخ في الفنادق الكبرى',
        'رئيس قسم المطبخ (Chef de partie)',
        'طباخ محترف في مطاعم عصرية',
        'إطلاق مشروع مطعم خاص / ريادة الأعمال الغذائية',
        'العمل في المطارات، السفن السياحية، والشركات العالمية الكبرى'
      ]
    }
  },
  {
    id: 'cap-patisserie',
    category: 'diplomante',
    title: {
      fr: 'CAP Pâtisserie',
      ar: 'شهادة الكفاءة: الحلويات'
    },
    description: {
      fr: 'Développez vos compétences en pâtisserie occidentale et création artisanale.',
      ar: 'طور مهاراتك الفنية في تحضير وتزيين الحلويات الغربية والشرقية الراقية.'
    },
    duration: {
      fr: '12 Mois',
      ar: '12 شهراً'
    },
    certification: {
      fr: 'Diplôme d’État (CAP)',
      ar: 'شهادة كفاءة مهنية معتمدة'
    },
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Le CAP Pâtisserie forme des professionnels hautement qualifiés maîtrisant les pâtes de base, les crèmes, l’entremets et les créations chocolatées d’excellence.',
      ar: 'يؤهل تكوين الحلويات مهنيين متمكنين من تحضير مختلف العجائن الأساسية، الكريمات، المخبوزات والحلويات الراقية والديكور الإبداعي.'
    },
    objectives: {
      fr: [
        'Maîtriser les pâtes de base (feuilletée, brisée, choux, levée)',
        'Réaliser les crèmes classiques et modernes',
        'Concevoir des entremets complexes et décors artistiques'
      ],
      ar: [
        'إتقان العجاين الأساسية (العجينة المورقة، الرغوية، الشو، المخبوزة)',
        'تحضير وتركيب الكريمات الكلاسيكية والعصرية بكفاءة',
        'تصميم كعكات المناسبات والديكور الفني الراقي للفنادق'
      ]
    },
    modules: {
      fr: [
        'Technologie de la pâtisserie',
        'Travail de la pâte et viennoiserie',
        'Crémologie et montages',
        'Règles sanitaires en labo',
        'Stage pratique'
      ],
      ar: [
        'تكنولوجيا وصناعة الحلويات والمواد',
        'فن العجائن وحلويات المخبز',
        'تقنيات الكريمات والتركيب المعقد',
        'المعايير الصحية الصارمة في مخابز الحلويات',
        'فترة تربص ميداني'
      ]
    },
    requirements: {
      fr: [
        'Niveau d’enseignement moyen ou de niveau équivalent',
        'Minutie, passion créative et patience'
      ],
      ar: [
        'المستوى الدراسي المتوسط على الأقل للالتحاق',
        'الدقة، الصبر، اللمسة الفنية والشغف بالألوان والأشكال'
      ]
    },
    opportunities: {
      fr: [
        'Artisan Pâtissier',
        'Chef de laboratoire en hôtel/restaurant',
        'Ouvrir son propre atelier de pâtisserie événementielle'
      ],
      ar: [
        'صانع حلويات حرفي مستقل',
        'رئيس مخبر حلويات في الفنادق الفاخرة',
        'تأسيس مخبزة أو متجر حلويات خاص بالمناسبات'
      ]
    }
  },
  {
    id: 'cap-reception',
    category: 'diplomante',
    title: {
      fr: 'CAP Réception Hôtelière',
      ar: 'شهادة الكفاءة: الاستقبال الفندقي'
    },
    description: {
      fr: 'Maîtrisez l’accueil, la communication et la gestion des réservations.',
      ar: 'أتقن مهارات التواصل، وفنون الاستقبال، وإدارة الحجوزات والعلاقات مع الزبائن.'
    },
    duration: {
      fr: '12 Mois',
      ar: '12 شهراً'
    },
    certification: {
      fr: 'Diplôme d’État (CAP)',
      ar: 'شهادة كفاءة مهنية معتمدة'
    },
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Le CAP Réception vous prépare à devenir le visage incontournable des hôtels de standing en maîtrisant les logiciels de gestion, la communication multilingue et l’approche client haut de gamme.',
      ar: 'يعدك تخصص الاستقبال لتكون الواجهة الأساسية لأرقى الفنادق من خلال إتقان برمجيات الحجز، تسيير الغرف، والتواصل الفعال بلغات متعددة.'
    },
    objectives: {
      fr: [
        'Assurer l’accueil physique et téléphonique des clients',
        'Gérer le planning des réservations et les caisses de réception',
        'Résoudre les réclamations clients de façon professionnelle'
      ],
      ar: [
        'ضمان الاستقبال والتواصل المثالي الهاتفي والمباشر للنزلاء',
        'تسيير ومراقبة حجوزات الغرف والإسكان وحسابات الاستقبال',
        'حل الإشكاليات وحل شكاوي العملاء بمرونة ومهنية راقية'
      ]
    },
    modules: {
      fr: [
        'Techniques d’accueil et de conciergerie',
        'Logiciels de gestion hôtelière (PMS)',
        'Anglais et Français professionnels hôteliers',
        'Facturation et encaissement',
        'Stage pratique'
      ],
      ar: [
        'تقنيات الاستقبال والاتصال وخدمة العملاء',
        'استخدام برمجيات تسيير الفنادق الرقمية الحديثة',
        'اللغة الإنجليزية والفرنسية المخصصة للفندقة',
        'نظم الفوترة والاستخلاص والصيرفة اليومية',
        'المعايير الأمنية وتربص تطبيقي'
      ]
    },
    requirements: {
      fr: [
        'Niveau d’enseignement secondaire souhaité',
        'Présentation irréprochable et aisance verbale',
        'Notions de base en langues étrangères'
      ],
      ar: [
        'يفضل مستوى دراسي ثانوي',
        'حسن المظهر واللباقة واللباقة اللفظية العالية',
        'مبادئ أساسية في اللغات الأجنبية'
      ]
    },
    opportunities: {
      fr: [
        'Réceptionniste d’Hôtel',
        'Night Auditor',
        'Agent d’accueil touristique ou en conciergerie'
      ],
      ar: [
        'موظف استقبال في فندق مصنف',
        'مراقب جودة الحجوزات وجناح الاستقبال',
        'عون استقبال وترحيب في المطارات، الشركات الكبرى والمؤسسات السياحية'
      ]
    }
  },
  {
    id: 'chef-de-rang',
    category: 'qualifiante',
    title: {
      fr: 'Chef de Rang',
      ar: 'رئيس صف (سيرفيس)'
    },
    description: {
      fr: 'Formation pratique pour les métiers du service de table et du service haut de gamme.',
      ar: 'تكوين تأهيلي وتطبيقي لاحتراف فنون الخدمة وقيادة خدمة الموائد في المطاعم المصنفة.'
    },
    duration: {
      fr: '3 Mois',
      ar: '3 أشهر'
    },
    certification: {
      fr: 'Certificat de Formation Professionnelle',
      ar: 'شهادة تأهيلية معتمدة'
    },
    image: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Devenez le pivot d’une salle de restaurant. Le Chef de Rang gère sa zone, dresse les tables de prestige, conseille sur la carte et supervise le bon déroulé du service.',
      ar: 'كن العمود الفقري في صالة المطعم وخدمة الزوار. يدير رئيس الصف منطقته، يحضر الموائد الراقية، يقدم النصائح حول قائمة الطعام ويشرف على الخدمة.'
    },
    objectives: {
      fr: [
        'Maîtriser les types de services (à la française, à l’anglaise, à l’assiette)',
        'Dresser une table selon les standards de la gastronomie',
        'Coordonner les équipes de serveurs et communiquer avec la cuisine'
      ],
      ar: [
        'إتقان مختلف أنواع الخدمة (الفرنسية، الإنجليزية، الخدمة بالطبق)',
        'تحضير وتهيئة موائد الطعام الفاخرة وفق البروتوكول العالمي',
        'تنسيق جهود أعوان الخدمة والاتصال السريع مع المطبخ'
      ]
    },
    modules: {
      fr: [
        'Gastronomie et connaissance des mets',
        'Mise en place de la salle',
        'Techniques de découpage et de service de prestige',
        'Relationnel client et ventes'
      ],
      ar: [
        'معرفة الأطباق وثقافة تذوق الطعام الفاخر',
        'إعداد وصناعة هيبة صالة الطعام والموائد',
        'تقنيات التقطيع الاحترافي وتقديم الأنساق الراقية',
        'إدارة العلاقة مع العملاء والبيع الإقناعي للقائمة'
      ]
    },
    requirements: {
      fr: [
        'Esprit d’équipe, grande politesse et résistance physique.',
        'Sens de l’observation et attitude distinguée.'
      ],
      ar: [
        'حب العمل الجماعي، اللباقة التامة، والقدرة على التدفق الحركي.',
        'دقة الملاحظة والمظهر المتميز الدائم.'
      ]
    },
    opportunities: {
      fr: [
        'Chef de rang en restaurant gastronomique',
        'Maître d’hôtel adjoint',
        'Superviseur de banquet / Traiteur événementiel'
      ],
      ar: [
        'رئيس صف في مطعم راق ومصنف',
        'مساعد مدير صالة الفندق (Maître d’hôtel)',
        'مشرف الخدمة والحفلات والمناسبات الكبرى'
      ]
    }
  },
  {
    id: 'pizzaiolo',
    category: 'qualifiante',
    title: {
      fr: 'Pizzaiolo Professionnel',
      ar: 'صانع بيتزا محترف'
    },
    description: {
      fr: 'Apprentissage des techniques de préparation professionnelles de la pizza italienne.',
      ar: 'تعلم فنون تحضير عجينة وسلسلة صلصات وطهي البيتزا الإيطالية بالمعايير العالمية.'
    },
    duration: {
      fr: '1.5 Mois',
      ar: 'شهرة ونصف'
    },
    certification: {
      fr: 'Certificat de Qualification',
      ar: 'شهادة تأهيل مهني'
    },
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Une spécialisation très demandée en Algérie et partout dans le monde. Apprenez le secret des empâtements, la maturation à froid, la sélection des produits et l’utilisation des fours à bois ou électriques.',
      ar: 'تخصص ذو طلب قياسي وواسع جداً. تفاصيل الدقيق، العجن والترطيب، ميكانيزمات التخمير البارد، كيفية اختيار المكونات والتحكم في درجة حرارة الأفران.'
    },
    objectives: {
      fr: [
        'Faire une pâte à pizza napolitaine ou romaine d’exception',
        'Gérer le façonnage manuel (sans rouleau)',
        'Maîtriser la cuisson parfaite à haute température'
      ],
      ar: [
        'تحضير عجين بيتزا نابوليتان وروما الفائقة',
        'طرق الفرد والفتح اليدوي بالهواء دون الضغط على الأطراف',
        'التحكم الأمثل في طهي البيتزا داخل أفران تصل حرارتها لـ 450 درجة'
      ]
    },
    modules: {
      fr: [
        'Ingrédients, microbiologie et farinométrie',
        'Processus de pétrissage et fermentation',
        'Façonnage, étalage et garniture équilibrée',
        'Pratique intense sur four professionnel'
      ],
      ar: [
        'دراسة المكونات، الخمائر وعلم نسبة رطوبة الطحين',
        'هندسة العجن والتخمير والإنضاج البارد',
        'تقنيات فتح وتدوير العجين، كيفية وضع الصلصة والمكونات بالتوازن',
        'تدريب مكثف على الأفران المحترفة'
      ]
    },
    requirements: {
      fr: [
        'Aucun diplôme préalable nécessaire.',
        'Sérieux et goût pour le travail manuel et l’organisation.'
      ],
      ar: [
        'لا يشترط أي شهادة أو مستوى دراسي مسبق.',
        'الجدية التامة وحب العمل اليدوي ومواجهة الضغط الحركي.'
      ]
    },
    opportunities: {
      fr: [
        'Artisan Pizzaiolo indépendant',
        'Chef pizzaiolo en pizzeria spécialisée',
        'Chef de stand ou de camion-pizza mobile'
      ],
      ar: [
        'إطلاق محل بيتزا خاص مبتكر وناجح',
        'شيف صانع بيتزا في مطاعم ومحلات متخصصة',
        'العمل في المطاعم السياحية والفنادق الفخمة'
      ]
    }
  },
  {
    id: 'viennoiserie',
    category: 'qualifiante',
    title: {
      fr: 'Viennoiserie & Boulangerie Fine',
      ar: 'صناعة الكرواسون والمعجنات'
    },
    description: {
      fr: 'Spécialisation en produits de boulangerie fine, croissants et brioches levées.',
      ar: 'تكوين دقيق لإنتاج الكرواسون، الباريوش، الفطائر وتطبيقات التوريق الرائعة.'
    },
    duration: {
      fr: '2 Mois',
      ar: 'شهرين'
    },
    certification: {
      fr: 'Certificat Pratique de Spécialisation',
      ar: 'شهادة تخصص عملية'
    },
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Une discipline charnière de la boulangerie haut de gamme. Apprenez à réaliser le véritable croissant à la française, les pains au chocolat feuilletés croustillants et les brioches moelleuses.',
      ar: 'نقطة التحول في عالم المعجنات والمخبوزات الفاخرة. تعلم صناعة الكرواسون الفرنسي الأصيل، خبر الشكلاطة المقرمش والمطاطي، والبريوش الهش بحشوات مبتكرة.'
    },
    objectives: {
      fr: [
        'Comprendre les mécanismes de fermentation (levain actif, levure)',
        'Maitriser le feuilletage et le tourage du beurre de feuilletage',
        'Cuisson et glaçage professionnel'
      ],
      ar: [
        'فهم هندسة وميكانيزمات التخمير والتحكم في الرطوبة والحرارة',
        'إتقان عمليات التوريق المزدوج والفرد مع الزبدة الاحترافية',
        'تقنيات الطهي المناسب واللمعان والمظهر الذهبي الخارجي'
      ]
    },
    modules: {
      fr: [
        'Sélection des farines et beurres techniques',
        'Pétrissage et pointage de la pâte levée feuilletée (PLF)',
        'Techniques de façonnage traditionnel et moderne',
        'Gestion de la pousse et conduite de cuisson'
      ],
      ar: [
        'اختيار الطحين المخصص، والزبدة الفنية المناسبة للتوريق',
        'العجن والتقطيع والتحضير الأولي للعجينة المورقة المخمرة',
        'تقنيات التشكيل اليدوي للكرواسون الدائري، الكلاسيكي والحديث',
        'برمجة الفرن ودرجة الرطوبة والطهي السليم'
      ]
    },
    requirements: {
      fr: [
        'Être passionné de boulangerie ou avoir des notions en cuisine/pâtisserie.'
      ],
      ar: [
        'الشغف بالمخبوزات، أو امتلاك معرفة ومبادئ أولية في الطبخ والحلويات.'
      ]
    },
    opportunities: {
      fr: [
        'Artisan Viennois qualifié',
        'Chef tourier en boulangerie-pâtisserie',
        'Ouvrir son propre salon de thé et de viennoiserie'
      ],
      ar: [
        'حرفي معجنات ممتاز ومؤهل',
        'مسؤول توريق وعجين (Chef tourier) في كبرى المحلات',
        'إنشاء قاعة شاي مخبز راقية ومميزة'
      ]
    }
  },
  {
    id: 'chocolaterie',
    category: 'qualifiante',
    title: {
      fr: 'Chocolaterie Fine & Confiserie',
      ar: 'شوكولاتيي: فن الشوكولاته والحلويات'
    },
    description: {
      fr: 'Initiation et perfectionnement dans le travail du chocolat, tempérage et bonbons.',
      ar: 'التحكم والتألق في صهر، تبريد، قولبة وصناعة الشوكولاتة الفاخرة والعلب التذكارية.'
    },
    duration: {
      fr: '3 Semaines',
      ar: '3 أسابيع'
    },
    certification: {
      fr: 'Attestation de Formation Pratique',
      ar: 'شهادة تكوين تطبيقي'
    },
    image: 'https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Découvrez la noblesse du cacao. Apprenez le tempérage par tablage, réalisez vos propres bonbons chocolat, ganaches parfumées, pralinés croquants et maîtrisez le brillant miroir.',
      ar: 'اكتشف روعة ونبل مادة الكاكاو. تعلم تقنيات تعديل حرارة الشوكولاتة، تحضير حشوات الشوكولاتة، صناعة حبات الـ Truffes والـ Ganaches اللذيذة والتحكم في اللمعان اللؤلئي.'
    },
    objectives: {
      fr: [
        'Réussir la courbe thermique du chocolat (noir, lait, blanc)',
        'Créer des décors artistiques en chocolat',
        'Concevoir des ganaches lisses, aérées et des pralinés artisanaux'
      ],
      ar: [
        'قراءة المنحنى الحراري وضبط درجات الصهر والتبريد للشوكولاتة بمختلف أنواعها',
        'تصميم أشكال وديكورات تزيين مبهرة من الشوكولاتة الصلبة',
        'تركيب حشوات غاناش ناعمة وبرايتات براليني مقرمشة يدوياً'
      ]
    },
    modules: {
      fr: [
        'Origine et types de cacao',
        'Tempérage sur marbre et trempage des bonbons',
        'Moulage, cristallisation et démoulage parfait',
        'Techniques de coloration au pistolet / décors'
      ],
      ar: [
        'أصول حبة الكاكاو وتصنيف المنتجات ومستويات الزبدة الكاكاو',
        'تعديل الحرارة على الرخام والقولبة الذكية باليدين',
        'بلورة الشوكولاته في التبريد لتسهيل استخراج الحبات بلمعان فائق',
        'تقنيات التلوين الهوائي للشكولاتة الرائعة والمناسبات'
      ]
    },
    requirements: {
      fr: [
        'Aucun prérequis. Cette formation est idéale en complément d’une formation Pâtisserie.'
      ],
      ar: [
        'لا يشترط أي خبرة سابقة. هذا التكوين مكمل مثالي وخرافي لتخصص الحلويات.'
      ]
    },
    opportunities: {
      fr: [
        'Maître Chocolatier artisan',
        'Prestataire événementiel haut de gamme',
        'Spécialiste décors en grand hôtel'
      ],
      ar: [
        'صانع شوكولاتة معتمد مستقل ومبدع',
        'تقديم علب هدايا وشوكولاتة مخصصة للمناسبات الفخمة والأعراس',
        'مختص تزيين وهياكل شوكولاتية فنية للفنادق الكبرى والمطاعم'
      ]
    }
  },
  {
    id: 'informatique',
    category: 'carte',
    title: {
      fr: 'Informatique & Bureautique',
      ar: 'إعلام آلي ومكتبية وإدارية'
    },
    description: {
      fr: 'Maîtrisez les outils informatiques bureautiques essentiels et l’internet.',
      ar: 'أتقن المهارات الرقمية الأساسية، معالجة النصوص، الجداول الإلكترونية، والاتصال المهني.'
    },
    duration: {
      fr: '1.5 Mois',
      ar: 'شهر ونصف'
    },
    certification: {
      fr: 'Attestation de Compétence Bureautique',
      ar: 'شهادة كفاءة برمجية ومكتبية'
    },
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'La réussite professionnelle moderne nécessite d’excellentes bases bureautiques. Apprenez Word, Excel, PowerPoint et les méthodes de gestion documentaire et de messagerie professionnelle.',
      ar: 'يتطلب التميز والنجاح الوظيفي المعاصر إتقان مهارات الحوسبة والمكتبية. تعلم معالجة التقارير وكتابة المراسلات (Word)، تنظيم وحساب البيانات (Excel)، والبريد والإنتاج الرقمي ككل.'
    },
    objectives: {
      fr: [
        'Produire rapidement des rapports pros et courriers structurés',
        'Créer des feuilles de calcul automatisées et tableaux de bord financiers simples',
        'Organiser le stockage Cloud de l’administration commerciale'
      ],
      ar: [
        'صياغة احترافية وسريعة للتقارير والمراسلات الرسمية في العمل',
        'صناعة وحساب ميزانيات وجداول معقدة وتلقائية بمجالات تسيير الإنتاج المالي والعمال',
        'حجوزات، تسويق، إدارة وتنظيم مستودعات التخزين السحابية للمؤسسات'
      ]
    },
    modules: {
      fr: [
        'Introduction et Windows fondamental',
        'Word d’entreprise : Conception et modèles',
        'Excel métier : Tableaux, formules et graphiques',
        'Outils collaboratifs cloud et sécurité'
      ],
      ar: [
        'مقدمة في نظام نظام النوافذ Windows وأمن الحواسيب',
        'منسق النصوص Word: تحضير وإنشاء النماذج الرسمية',
        'منظم البيانات Excel: الصيغ، المخططات البيانية والجداول المحورية',
        'أدوات العمل الجماعي السحابي، والبريد الإلكتروني المهني والبحث'
      ]
    },
    requirements: {
      fr: [
        'Savoir lire et écrire, curiosité pour le digital.'
      ],
      ar: [
        'إتقان القراءة والكتابة، والفضغ والرغبة في دخول معالجة التكنلوجيا الرقمية.'
      ]
    },
    opportunities: {
      fr: [
        'Secrétaire / Assistant administratif ou commercial',
        'Chargé de saisie de données pour entreprises',
        'Gestionnaire de caisse informatisée'
      ],
      ar: [
        'سكرتير / مساعد إداري وتجاري متكامل',
        'عون مدخل ومسجل بيانات للشركات والمصالح العمومية',
        'مشرف الصناديق الرقمية ونقاط البيع للمحلات التجارية الكبرى'
      ]
    }
  },
  {
    id: 'infographie',
    category: 'carte',
    title: {
      fr: 'Infographie & Design Graphique',
      ar: 'تصميم جرافيكي وإعلاني'
    },
    description: {
      fr: 'Formation en design graphique et maîtrise des outils créatifs numériques professionnels.',
      ar: 'تكوين متميز في الاتصال البصري وتصميم الهويات وتجارة الإعلانات عبر Photoshop و Illustrator.'
    },
    duration: {
      fr: '2 Mois',
      ar: 'شهرين'
    },
    certification: {
      fr: 'Certificat de Compétence Professionnelle',
      ar: 'شهادة كفاءة مهنية في التصميم'
    },
    image: 'https://images.unsplash.com/photo-1541462608141-2ff01dd914e0?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Le monde visuel offre d’immenses carrières. Apprenez Photoshop pour le traitement de l’image et Illustrator pour la création vectorielle, la conception de logos et la communication commerciale.',
      ar: 'المجال البصري يفتح لك آفاق ريادية وثورية. تعلم برمجيات Adobe الرائدة عالمياً لفلترة، تحرير الصور، إنشاء لوغو احترافي، بياقات التعبئة للمنتجات وتصميم منشورات السوشل ميديا.'
    },
    objectives: {
      fr: [
        'Comprendre les règles de base du design, de la typographie et des couleurs',
        'Dessiner des logos d’entreprise durables et modernes',
        'Créer des visuels marketing percutants prêts à l’impression ou le web'
      ],
      ar: [
        'فهم قواعد الفن البصري، العلاقات اللونية وهندسة الخطوط والكتل',
        'ابتكار شعارات تجارية ذكية وحديثة ومتفاعلة',
        'إعداد ملصقات إشهارية وتصاميم السوشيال ميديا وتجهيز الملفات للطباعة'
      ]
    },
    modules: {
      fr: [
        'Théories et fondamentaux graphiques',
        'Pratique Adobe Photoshop (Calques, masques, retouches)',
        'Pratique Adobe Illustrator (Tracés vectoriels, icônes)',
        'Conception charte graphique et portfolios'
      ],
      ar: [
        'نظريات التصاميم وصناعة الصورة وهوية الهوية البصرية',
        'التدريب على فوتوشوب Photoshop: الليرات، فلاتر، دمج وتطبيقات',
        'التدريب على إليستريتور Illustrator: الرسم المتجهي، الشعارات، الأنماط',
        'تصميم وبناء معرض أعمالك الخاص لجلب أول زبون'
      ]
    },
    requirements: {
      fr: [
        'Avoir un ordinateur personnel portable souhaité, esprit créatif.'
      ],
      ar: [
        'يفضل امتلاك حاسوب محمول شخصي للمتابعة والتطبيق، مع روح إبداعية.'
      ]
    },
    opportunities: {
      fr: [
        'Infographiste Junior en agence de communication',
        'Designer Graphique en Freelance indépendant',
        'Créateur de contenus visuels et de publicités digitales'
      ],
      ar: [
        'مصمم جرافيكي في وكالة إعلانات واتصالات',
        'مصمم حر (Freelance) عبر مواقع العمل عن بعد العالمية',
        'عون ومصمم محتوى إعلاني للشركات والمصانع ومتاجر البيع'
      ]
    }
  },
  {
    id: 'agent-hse',
    category: 'carte',
    title: {
      fr: 'Agent HSE (Hygiène, Sécurité, Environnement)',
      ar: 'عون النظافة، الأمن والبيئة HSE'
    },
    description: {
      fr: 'Formation en hygiène, sécurité routière et industrielle et environnement.',
      ar: 'تكوين متميز في تسيير مخاطر العمل، معايير السلامة، التدخل والإسعاف في المؤسسات والورشات.'
    },
    duration: {
      fr: '3 Mois',
      ar: '3 أشهر'
    },
    certification: {
      fr: 'Certificat Professionnel HSE',
      ar: 'شهادة تأهيل مهني في الأمن والسلامة'
    },
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Devenez le garant de la sécurité en entreprise. Apprenez le cadre réglementaire, l’analyse des risques, l’établissement des plans d’intervention et formez-vous au secourisme.',
      ar: 'كن الحامي وصاحب القرار لضمان السلامة في المؤسسات الإنتاجية والخدماتية. تعلم كيفية قراءة وتحديد المخاطر، التنسيق لخطط الإجلاء وحرائق المصانع والإسعاف الأولي.'
    },
    objectives: {
      fr: [
        'Identifier et évaluer les risques physiques, chimiques et biologiques au travail',
        'Connaître les lois de protection de l’environnement industriel',
        'Faire appliquer les directives de sécurité de manière diplomatique'
      ],
      ar: [
        'تحديد، تصنيف وتحييد المخاطر المادية، الكيميائية والبيولوجية في مكان العمل',
        'معرفة القوانين والقواعدد الوطنية والبيئية لتسيير النفايات الصناعية والأمن',
        'فرض شروط السلامة والتطبيق الصارم للملابس الوقائية بحكمة وقوة إدارية'
      ]
    },
    modules: {
      fr: [
        'Législation et réglementation HSE nationale',
        'Évaluation des risques et document unique',
        'Prévention incendie et utilisation des extincteurs',
        'Gestes d’urgence et secourisme (SST)'
      ],
      ar: [
        'التشريعات والأنظمة القانونية الجزائرية الحاكمة للصحة والأمن في العمل',
        'تقصي الحوادث وتقييم المخاطر وكتابة التقارير الإدارية الأمنية',
        'تقنيات مكافحة الحرائق والتعامل مع مطفأة الحرس والأنواع الثلاثة للحرائق',
        'الإسعاف الأولي الطبيعي والقلبي والتنفسي'
      ]
    },
    requirements: {
      fr: [
        'Niveau d’études minimal demandé.',
        'Sens des responsabilités et sang-froid élevé.'
      ],
      ar: [
        'الحد الأدنى للمستوى الدراسي المطلوب لتسجيل التخصص.',
        'تحمل كامل المسؤوليات، الحكمة والهدوء التام والقدرة على التدخل.'
      ]
    },
    opportunities: {
      fr: [
        'Inspecteur / Superviseur HSE dans la construction',
        'Agent de sécurité et d’organisation industrielle',
        'Responsable sécurité incendie dans des établissements de services'
      ],
      ar: [
        'عون أو مشرف أمن وسلامة HSE في ورشات البناء والمصانع',
        'عون وقاية وصحة في المؤسسات النفطية والسياحية والصناعية',
        'مسؤول سلامة وأمن وإجراءات الحماية في الفنادق الكبرى والمستشفيات والشركات'
      ]
    }
  },
  {
    id: 'cake-design',
    category: 'atelier',
    title: {
      fr: 'Cake Design Artistique',
      ar: 'ورشة عمل: تزيين الكعك الفني'
    },
    description: {
      fr: 'Création artistique, recouvrement en pâte à sucre et décoration de gâteaux d’exception.',
      ar: 'ورشة تطبيقية احترافية لتغطية الكعكات بعجينة السكر الطرية وصناعة مجسمات وتنسيقات فنية.'
    },
    duration: {
      fr: '1 Semaine (Intensif)',
      ar: 'أسبوع واحد (مكثف)'
    },
    certification: {
      fr: 'Attestation d’Atelier Professionnel',
      ar: 'شهادة مشاركة وتدريب معتمدة'
    },
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Devenez un virtuose des fêtes prestigieuses. Apprenez à lisser les angles de crème, modeler des fleurs comestibles, peindre sur sucre et assembler des gâteaux d’anniversaire ou mariage de plusieurs étages.',
      ar: 'كن النجم اللامع في أعياد الميلاد والأعراس الفخمة. تعلم كيفية الحصول على حواف حادة رائعة، قولبة وصناعة مجسمات وأزهار السكر الحية والتشكيل الفني اليدوي.'
    },
    objectives: {
      fr: [
        'Maîtriser le lissage parfait (chocolat de couverture et ganache)',
        'Apprendre le recouvrement sans plis de la pâte à sucre',
        'Structurer de manière sécurisée un gâteau étagé géant (Wedding cake)'
      ],
      ar: [
        'إتقان التمليس التام للحواف الحادة عبر الشوكولاتة والتغطية',
        'تعلم تغطية الكعك بدون عيوب وتشققات أو فقاعات هواء وبكل انسيابية للزوايا',
        'بناء وهيكلة ودعم الكعكات الشاهقة متعددة الأدوار (Wedding cake) بأمان'
      ]
    },
    modules: {
      fr: [
        'Recettes spéciales de gâteaux d’assise (Sponge cake, Molly)',
        'Techniques de garniture stable (Ganache de fourrage)',
        'Recouvrement, lissage parfait et angles droits',
        'Modelage créatif tridimensionnel'
      ],
      ar: [
        'استكشاف وصفات الكيك المتين الصالح للدعم والديكور (Molly cake, Sponge)',
        'تقنيات تحضير حشوات ثابتة وناعمة ومقاومة للحرارة',
        'عملية طلاء الزوايا القائمة، تمليس الأطراف ووضع عجينة السكر',
        'تقنيات صناعة ورود ومجسمات كرتونية وشخصيات ثلاثية الأبعاد'
      ]
    },
    requirements: {
      fr: [
        'Pratique courante de la pâtisserie d’usage recommandée.'
      ],
      ar: [
        'المعرفة وممارسة صناعة الكيك البسيطة في المطبخ تعد ميزة رائعة.'
      ]
    },
    opportunities: {
      fr: [
        'Cake Designer indépendant pour événements spéciaux',
        'Spécialiste décoration sur commande',
        'Animateur d’ateliers créatifs gastronomiques'
      ],
      ar: [
        'مصمم كعك مستقل لطلبات الأعراس وأعياد الميلاد والشركات',
        'مختص تزيين حلويات في مخابز ومصانع حلويات المناسبات الكبرى',
        'ابتكار علامة تجارية فريدة من البيت لإنتاج الكاب كيك وتقديم الحلويات الراقية'
      ]
    }
  },
  {
    id: 'layer-cake',
    category: 'atelier',
    title: {
      fr: 'Layer Cake & Pâtisserie Tendance',
      ar: 'ورشة عمل: لير كيك والحلويات العصرية'
    },
    description: {
      fr: 'Techniques modernes de pâtisserie événementielle, glaçages miroirs et dripping.',
      ar: 'ورشة تطبيقية لابتكار كعكات الطبقات العصرية، صناعة الشوكولاتة الذائبة المتساقطة والكريمات الخفيفة.'
    },
    duration: {
      fr: '3 Jours (Pratique intence)',
      ar: '3 أيام (تطبيق وتدريب مكثف)'
    },
    certification: {
      fr: 'Attestation de Participation Pratique',
      ar: 'شهادة إتقان الورشة العملية'
    },
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'L’une des tendances les plus vendeuses de la pâtisserie moderne. Maîtrisez le montage en couche, les effets de texture, le drip de chocolat parfait et la décoration contemporaine en crème chantilly, meringue ou fruits frais.',
      ar: 'من أكثر صيحات الطعام والحلويات رغبة ومبيعاً في الجزائر. تعلم تركيب الكيك متعدد الطبقات المتجانسة، صناعة الكريمات الأنيقة المخفوقة، تقنيات سيلان الشوكولاته المتناسق والإكسسوارات العصرية.'
    },
    objectives: {
      fr: [
        'Réaliser des génoises ultra-moelleuses avec une tenue impeccable',
        'Maîtriser le montage en couches uniformes de crèmes légères farcies',
        'Créer le drip effect parfait sans coulures excessives'
      ],
      ar: [
        'صناعة كيك جينواز خفيف جداً، مطاطي ومتماسك بأمان',
        'تركيب طبقات متساوية ومحشوة بالفواكه والمقرمشات والشوكولاتوات الكثيفة',
        'إتقان اللمسة النهائية الفنية لتساقط الصوص المتجمد (Drip) بشكل بديع'
      ]
    },
    modules: {
      fr: [
        'Génoise moderne et découpes de disques',
        'Crèmes tendance (Crème au beurre meringue suisse, Ganache montée)',
        'Dressing de couches, insertion croustillante et fruits',
        'Finition extérieure, dripping et décors de macarons/fleurs'
      ],
      ar: [
        'تحضير الجينواز المثالية للتقطيع الدقيق',
        'تركيز الكريمات الخفيفة الهوائية (Swiss Meringue Buttercrem, Ganache monté)',
        'تجميع وحشو الكيك وتثبيته المظهري الخارجي',
        'ميكانيزم تزيين السطح، صناعة سيلان الشوكولاتة والأزهار والمكارون'
      ]
    },
    requirements: {
      fr: [
        'Aucun prérequis. Ouvert même aux débutants motivés.'
      ],
      ar: [
        'مفتوح للمبتدئين والهواة وعشاق صناعة كيك الأعياد بالمنزل.'
      ]
    },
    opportunities: {
      fr: [
        'Faire de sa passion d’excellent revenus à domicile',
        'Spécialisation dans les salons de thé à forte identité moderne',
        'Conception de desserts de fêtes d’entreprises'
      ],
      ar: [
        'تحويل الهواية المنزلية لمصدر دخل ممتاز ومستمر من البيت',
        'العمل وتطوير عروض مطاعم وصالونات الشاي المعاصرة ومحلات الكيك',
        'صناعة بوفيهات المناسبات وتقديم الحلويات المحدثة والمبتكرة'
      ]
    }
  },
  {
    id: 'barman',
    category: 'atelier',
    title: {
      fr: 'Barman / Barmaid',
      ar: 'ورشة عمل: بارمان وسيرفيس المشروبات'
    },
    description: {
      fr: 'Service, mixologie et techniques professionnelles de préparation de boissons.',
      ar: 'ورشة تطبيقية فريدة لتعلم تحضير العصائر الفنية، المشروبات الفوارة، ميكس المكونات اللذيذة.'
    },
    duration: {
      fr: '2 Semaines',
      ar: 'أسبوعين من التدريب'
    },
    certification: {
      fr: 'Attestation Pratique de Mixologie et Bar',
      ar: 'شهادة كفاءة باريستا وبارمان عملية'
    },
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    overview: {
      fr: 'Le Barman ou la Barmaid est le créateur de l’ambiance et du goût des lounges et hôtels de luxe. Apprenez à manier le shaker, doser les sirops, créer des cocktails sans alcool signatures raffinés et maîtrisez le flair bartending élémentaire.',
      ar: 'البارمان هو صانع المتعة والذوق والأجواء الحماسية الراقية في كبرى الصالات والفنادق الفخمة. تعلم كيفية استخدام الشيكر، خلط السيروب والنكهات، تحضير الكوكتيلات المنعشة العصرية وطرق الخدمة الاستعراضية والتزيين.'
    },
    objectives: {
      fr: [
        'Connaître les alliances de goûts et classifications de boissons',
        'Maîtriser l’utilisation du matériel professionnel (Shaker, Doseur, Cuillère, Verres)',
        'Concevoir des boissons signature originales et des cocktails haut de gamme'
      ],
      ar: [
        'دراسة الثقافات الذوقية وتصنيف النكهات والمكونات المنسجمة',
        'إتقان كامل العتاد والأدوات (شيكر، الميزان الدقيق، ملاعق الخلط، الكؤوس المتفردة)',
        'ابتكار خلطات ومشروبات حصرية وعصرية ومبهرة للزبائن'
      ]
    },
    modules: {
      fr: [
        'Mise en place du bar et hygiène des bouteilles',
        'Techniques de versement et mesure de précision',
        'Recettes classiques internationales (Cocktails sans alcool de luxe)',
        'Design visuel des boissons (Garniture, herbes, fruits givrés)'
      ],
      ar: [
        'تنظيم وترتيب البار وسلامة ونظيفة العتاد وتنسيق القوارير',
        'تقنيات السكب الفني الذاتي وحساب الدقة بالعين والوزن',
        'طرق تحضير الكلاسيكيات العالمية (Moktails الإنعاشية، والكراميل والقهوة)',
        'تصميم ورسم واجهة المشروب (الليمون، الأعشاب المنعشة، تجليد الكأس)'
      ]
    },
    requirements: {
      fr: [
        'Aisance relationnelle, dynamisme et excellente mémoire et organisation.'
      ],
      ar: [
        'اللباقة الكبيرة، الحيوية، والسرعة الخيالية في الحفظ وصناعة العلاقات الإنسانية.'
      ]
    },
    opportunities: {
      fr: [
        'Barman / Chef de bar dans les salons hôteliers',
        'Mixologue dans les lounges réputés d’Algérie'
      ],
      ar: [
        'بارمان / باريستا في الفنادق الفاخرة وصالات الشاي المصنفة',
        'مشرف قسم المشروبات والبارات ومقدم حفلات الكوكتيل الراقية'
      ]
    }
  }
];

export const news: NewsItem[] = [
  {
    id: 'news-1',
    date: '2026-05-20',
    title: {
      fr: 'Nouvelle Session de Formation 2026',
      ar: 'افتتاح التسجيلات للدورة التدريبية الجديدة 2026'
    },
    content: {
      fr: 'Les inscriptions sont désormais officiellement ouvertes pour les nouvelles promotions en Cuisine Hôtelière, Pâtisserie, Réception, et Formations à la carte. Bénéficiez d’un cursus 100% pratique encadré par des professionnels du métier. Les places sont limitées afin de garantir un encadrement personnalisé à chaque étudiant. Déposez votre candidature en ligne dès aujourd’hui !',
      ar: 'يسر مدرسة إيلياد الإعلان عن فتح باب التسجيلات للموسم التدريبي الجديد في تخصصات الطبخ الفندقي، الحلويات، الاستقبال الفندقي، وعون HSE وباقي التخصصات. نضمن لكم تكويناً عالي المستوى، تطبيقياً بالكامل، مع مرافقة لتوفير التربص التطبيقي. يرجى التقديم عبر استمارة التسجيل في الموقع لضمان حجز مقعدكم.'
    },
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
    category: {
      fr: 'Sessions',
      ar: 'دورات جديدة'
    }
  },
  {
    id: 'news-2',
    date: '2026-05-15',
    title: {
      fr: 'Atelier Intensif de Cake Design Artistique',
      ar: 'ورشة عمل مكثفة وحصرية لتزيين الكعك الفني'
    },
    content: {
      fr: 'Participez à notre prochain atelier pratique animé par des experts de la pâtisserie événementielle. Apprenez le lissage parfait à angles droits, le drapage de la pâte à sucre de haute qualité et le modelage tridimensionnel créatif. Cet atelier est idéal pour les amateurs désireux de lancer leur activité de chez eux ou pour les boulangers-pâtissiers cherchant une spécialisation de prestige.',
      ar: 'انضموا إلينا في ورشة العمل المكثفة لتصميم وتزيين كعكات المناسبات وأعراس الأحلام. تعلموا تحضير الكريات والحشوات الثابتة والمقاومة للحرارة، التمليس الحاد المثالي، التغليف الإبداعي بدون شقوق وصناعة الورود والمجسمات باليدين. تدريب تطبيقي بالكامل بأدوات حقيقية وشهد في نهاية الورشة.'
    },
    image: 'https://images.unsplash.com/photo-1461088945293-0c17689e48ac?auto=format&fit=crop&q=80&w=800',
    category: {
      fr: 'Atelier',
      ar: 'ورشة عمل'
    }
  },
  {
    id: 'news-3',
    date: '2026-05-10',
    title: {
      fr: 'Promotion Étudiante et Facilités de Paiement',
      ar: 'تخفيضات وتسهيلات استثنائية في الدفع للطلبة'
    },
    content: {
      fr: 'Dans le but de rendre l’enseignement professionnel d’excellence accessible à tous les jeunes talents en Algérie, École Iliade propose désormais des facilités de paiement échelonnées sans frais supplémentaires pour l’ensemble de ses diplômes CAP. Des tarifs d’inscriptions réduits sont également réservés pour les dépôts administratifs de groupe d’étudiants. Contactez notre secrétariat via WhatsApp pour en savoir plus.',
      ar: 'إيماناً منا بتمكين الشباب الجزائري الموهوب وتسهيل ولوجهم نحو التميز المهني، يسعدنا تفعيل نظام الدفع بالتقسيط المريح والمجزأ على دفعات طيلة فترة الدراسة بدون أي رسوم إضافية لجميع تخصصات شهادة الكفاءة المهنية ومختلف التأهيلات. تواصلوا مع إدارة مدرسة إيلياد عبر واتساب لتفاصيل أوسع.'
    },
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=800',
    category: {
      fr: 'Promotion',
      ar: 'تسهيلات الدفع'
    }
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Karim Benali',
    role: {
      fr: 'Diplômé en Cuisine Hôtelière — Chef cuisinier',
      ar: 'خريج الطبخ الفندقي — رئيس طهاة حالياً'
    },
    avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=150',
    text: {
      fr: '“Une expérience extraordinaire à l’École Iliade. Les ateliers pratiques m’ont donné la confiance nécessaire et les formateurs, tous issus de grands hôtels, m’ont transmis la rigueur. J’ai trouvé mon travail de Chef de partie immédiatement après mon stage !”',
      ar: '“تجربتي في مدرسة إيلياد كانت نقلة نوعية في حياتي. التكوين التطبيقي والتدريبات اليومية منحتني ثقة مطلقة بالنفس. المكونون مهنيون رائعون علمونا الانضباط والصرامة الفندقية، وحصلت على وظيفتي في مطعم شهير عقب انتهاء التربص!”'
    },
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Amel Mansouri',
    role: {
      fr: 'Diplômée en Pâtisserie – Créatrice d’Atelier sucré',
      ar: 'خريجة الحلويات — صاحبة متجر ومحل حلويات خاص'
    },
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    text: {
      fr: '“Les formateurs d’Iliade sont d’une patience et d’une compétence remarquables. En plus d’apprendre les bases du CAP, j’ai pu me perfectionner lors des ateliers de Cake Design. Aujourd’hui, j’ai ma propre entreprise de gâteaux d’exception de chez moi et les commandes ne désemplissent pas.”',
      ar: '“أساتذة مدرسة إيلياد محترفون غاية في الكفاءة والصبر والتعامل الأبوي. لم نتعلم فقط أساسيات تخصص الحلويات بل احترفنا معهم الديكور العصري اللذيذ وتزيين كعكات المناسبات. اليوم أملك اسمي التجاري ومشروعي الخاص وأتلقى طلبيات مذهلة يومياً.”'
    },
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Yacine Merari',
    role: {
      fr: 'Ancien Étudiant en CAP Réception — Agent de Conciergerie',
      ar: 'خريج الاستقبال الفندقي — موظف استقبال فندقي'
    },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    text: {
      fr: '“Je recommande vivement l’École Iliade. C’est la référence absolue en Algérie pour l’hôtellerie. Les cours sur les logiciels hôteliers et le jeu de rôle en conditions d’accueil réelles ont fait toute la différence lors de mes entretiens d’embauche.”',
      ar: '“أوصي بشدة بالتسجيل في مدرسة إيلياد للفندقة والسياحة. تعتبر المرجع الأول والأنسب في الجزائر للاحتراف الفندقي. دروس برمجيات الاستقبال ومحاكاة العلاقات مع الزبائن بالمدرسة صنعت الفارق التام لي في مقابلات التوظيف بالفنادق الكبرى.”'
    },
    rating: 5
  }
];
