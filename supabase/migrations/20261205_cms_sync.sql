-- École Iliade: connect the admin to the new site. Run after 20261204_admission_documents.sql.
-- Additive and safe to run twice. Edits already made in the admin are kept.

begin;

-- 1. Formations: the fields the new site shows that the old table lacked -------
alter table cms_formations add column if not exists short_title_fr text;
alter table cms_formations add column if not exists short_title_ar text;
alter table cms_formations add column if not exists modules_fr text[] default '{}';
alter table cms_formations add column if not exists modules_ar text[] default '{}';
alter table cms_formations add column if not exists image_credit text;
update cms_formations set modules_fr = '{}' where modules_fr is null;
update cms_formations set modules_ar = '{}' where modules_ar is null;
update cms_formations set short_title_fr = coalesce(short_title_fr, 'CAP Cuisine hôtelière'), short_title_ar = coalesce(short_title_ar, 'الطبخ الفندقي'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Techniques de base (Découpages, fonds, liaisons)', 'Cuisine traditionnelle de terroir', 'Cuisine moderne et gastronomique internationale', 'Hygiène et sécurité alimentaire', 'Gestion, économie de matière et gestion des stocks', 'Stage pratique en établissement hôtelier de renom']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['التقنيات والمبادئ الأساسية (طرق التقطيع، الأسس والصلصات)', 'الطبخ التقليدي والمحلي الأصيل', 'الطبخ العصري والعالمي الفاخر', 'قواعد النظافة والصحة والسلامة الغذائية', 'تسيير المطبخ وإدارة المخزون والمواد الأولية', 'تربص تطبيقي ميداني في مؤسسات فندقية كبرى']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 1 else display_order end
  where id = 'cap-cuisine-hoteliere';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'CAP Pâtisserie'), short_title_ar = coalesce(short_title_ar, 'الحلويات'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Technologie de la pâtisserie', 'Travail de la pâte et viennoiserie', 'Crémologie et montages', 'Règles sanitaires en labo', 'Stage pratique']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['تكنولوجيا وصناعة الحلويات والمواد', 'فن العجائن وحلويات المخبز', 'تقنيات الكريمات والتركيب المعقد', 'المعايير الصحية الصارمة في مخابز الحلويات', 'فترة تربص ميداني']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 2 else display_order end
  where id = 'cap-patisserie';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'CAP Réception hôtelière'), short_title_ar = coalesce(short_title_ar, 'الاستقبال الفندقي'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Techniques d’accueil et de conciergerie', 'Logiciels de gestion hôtelière (PMS)', 'Anglais et Français professionnels hôteliers', 'Facturation et encaissement', 'Stage pratique']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['تقنيات الاستقبال والاتصال وخدمة العملاء', 'استخدام برمجيات تسيير الفنادق الرقمية الحديثة', 'اللغة الإنجليزية والفرنسية المخصصة للفندقة', 'نظم الفوترة والاستخلاص والصيرفة اليومية', 'المعايير الأمنية وتربص تطبيقي']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 3 else display_order end
  where id = 'cap-reception';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Chef de rang'), short_title_ar = coalesce(short_title_ar, 'رئيس صف'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Gastronomie et connaissance des mets', 'Mise en place de la salle', 'Techniques de découpage et de service de prestige', 'Relationnel client et ventes']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['معرفة الأطباق وثقافة تذوق الطعام الفاخر', 'إعداد وصناعة هيبة صالة الطعام والموائد', 'تقنيات التقطيع الاحترافي وتقديم الأنساق الراقية', 'إدارة العلاقة مع العملاء والبيع الإقناعي للقائمة']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 4 else display_order end
  where id = 'chef-de-rang';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Pizzaiolo'), short_title_ar = coalesce(short_title_ar, 'صانع بيتزا'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Ingrédients, microbiologie et farinométrie', 'Processus de pétrissage et fermentation', 'Façonnage, étalage et garniture équilibrée', 'Pratique intense sur four professionnel']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['دراسة المكونات، الخمائر وعلم نسبة رطوبة الطحين', 'هندسة العجن والتخمير والإنضاج البارد', 'تقنيات فتح وتدوير العجين، كيفية وضع الصلصة والمكونات بالتوازن', 'تدريب مكثف على الأفران المحترفة']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 5 else display_order end
  where id = 'pizzaiolo';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Viennoiserie'), short_title_ar = coalesce(short_title_ar, 'المعجنات المورقة'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Sélection des farines et beurres techniques', 'Pétrissage et pointage de la pâte levée feuilletée (PLF)', 'Techniques de façonnage traditionnel et moderne', 'Gestion de la pousse et conduite de cuisson']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['اختيار الطحين المخصص، والزبدة الفنية المناسبة للتوريق', 'العجن والتقطيع والتحضير الأولي للعجينة المورقة المخمرة', 'تقنيات التشكيل اليدوي للكرواسون الدائري، الكلاسيكي والحديث', 'برمجة الفرن ودرجة الرطوبة والطهي السليم']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 6 else display_order end
  where id = 'viennoiserie';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Chocolaterie'), short_title_ar = coalesce(short_title_ar, 'الشوكولاتة'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Origine et types de cacao', 'Tempérage sur marbre et trempage des bonbons', 'Moulage, cristallisation et démoulage parfait', 'Techniques de coloration au pistolet / décors']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['أصول حبة الكاكاو وتصنيف المنتجات ومستويات الزبدة الكاكاو', 'تعديل الحرارة على الرخام والقولبة الذكية باليدين', 'بلورة الشوكولاته في التبريد لتسهيل استخراج الحبات بلمعان فائق', 'تقنيات التلوين الهوائي للشكولاتة الرائعة والمناسبات']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 7 else display_order end
  where id = 'chocolaterie';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Informatique'), short_title_ar = coalesce(short_title_ar, 'الإعلام الآلي'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Introduction et Windows fondamental', 'Word d’entreprise : Conception et modèles', 'Excel métier : Tableaux, formules et graphiques', 'Outils collaboratifs cloud et sécurité']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['مقدمة في نظام النوافذ Windows وأمن الحواسيب', 'منسق النصوص Word: تحضير وإنشاء النماذج الرسمية', 'منظم البيانات Excel: الصيغ، المخططات البيانية والجداول المحورية', 'أدوات العمل الجماعي السحابي، والبريد الإلكتروني المهني والبحث']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 8 else display_order end
  where id = 'informatique';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Infographie'), short_title_ar = coalesce(short_title_ar, 'التصميم الجرافيكي'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Théories et fondamentaux graphiques', 'Pratique Adobe Photoshop (Calques, masques, retouches)', 'Pratique Adobe Illustrator (Tracés vectoriels, icônes)', 'Conception charte graphique et portfolios']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['نظريات التصاميم وصناعة الصورة والهوية البصرية', 'التدريب على فوتوشوب Photoshop: الليرات، فلاتر، دمج وتطبيقات', 'التدريب على إليستريتور Illustrator: الرسم المتجهي، الشعارات، الأنماط', 'تصميم وبناء معرض أعمالك الخاص لجلب أول زبون']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 9 else display_order end
  where id = 'infographie';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Agent HSE'), short_title_ar = coalesce(short_title_ar, 'عون HSE'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Législation et réglementation HSE nationale', 'Évaluation des risques et document unique', 'Prévention incendie et utilisation des extincteurs', 'Gestes d’urgence et secourisme (SST)']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['التشريعات والأنظمة القانونية الجزائرية الحاكمة للصحة والأمن في العمل', 'تقصي الحوادث وتقييم المخاطر وكتابة التقارير الإدارية الأمنية', 'تقنيات مكافحة الحرائق والتعامل مع مطفأة الحرس والأنواع الثلاثة للحرائق', 'الإسعاف الأولي الطبيعي والقلبي والتنفسي']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 10 else display_order end
  where id = 'agent-hse';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Cake design'), short_title_ar = coalesce(short_title_ar, 'تزيين الكعك'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Recettes spéciales de gâteaux d’assise (Sponge cake, Molly)', 'Techniques de garniture stable (Ganache de fourrage)', 'Recouvrement, lissage parfait et angles droits', 'Modelage créatif tridimensionnel']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['استكشاف وصفات الكيك المتين الصالح للدعم والديكور (Molly cake, Sponge)', 'تقنيات تحضير حشوات ثابتة وناعمة ومقاومة للحرارة', 'عملية طلاء الزوايا القائمة، تمليس الأطراف ووضع عجينة السكر', 'تقنيات صناعة ورود ومجسمات كرتونية وشخصيات ثلاثية الأبعاد']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 11 else display_order end
  where id = 'cake-design';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Layer cake'), short_title_ar = coalesce(short_title_ar, 'كعكة الطبقات'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Génoise moderne et découpes de disques', 'Crèmes tendance (Crème au beurre meringue suisse, Ganache montée)', 'Dressing de couches, insertion croustillante et fruits', 'Finition extérieure, dripping et décors de macarons/fleurs']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['تحضير الجينواز المثالية للتقطيع الدقيق', 'تركيز الكريمات الخفيفة الهوائية (Swiss Meringue Buttercream, Ganache monté)', 'تجميع وحشو الكيك وتثبيته المظهري الخارجي', 'ميكانيزم تزيين السطح، صناعة سيلان الشوكولاتة والأزهار والمكارون']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 12 else display_order end
  where id = 'layer-cake';
update cms_formations set short_title_fr = coalesce(short_title_fr, 'Barman / Barmaid'), short_title_ar = coalesce(short_title_ar, 'بارمان'),
  modules_fr = case when cardinality(modules_fr) = 0 then ARRAY['Mise en place du bar et hygiène des bouteilles', 'Techniques de versement et mesure de précision', 'Recettes classiques internationales (Cocktails sans alcool de luxe)', 'Design visuel des boissons (Garniture, herbes, fruits givrés)']::text[] else modules_fr end,
  modules_ar = case when cardinality(modules_ar) = 0 then ARRAY['تنظيم وترتيب البار وسلامة ونظيفة العتاد وتنسيق القوارير', 'تقنيات السكب الفني الذاتي وحساب الدقة بالعين والوزن', 'طرق تحضير الكلاسيكيات العالمية (Moktails الإنعاشية، والكراميل والقهوة)', 'تصميم ورسم واجهة المشروب (الليمون، الأعشاب المنعشة، تجليد الكأس)']::text[] else modules_ar end,
  image_credit = coalesce(image_credit, 'Illustration — photo de l''école à venir'), display_order = case when display_order = 0 then 13 else display_order end
  where id = 'barman';

-- 2. Testimonials: the role line under each name, and an order ------------------
alter table cms_testimonials add column if not exists role_fr text;
alter table cms_testimonials add column if not exists role_ar text;
alter table cms_testimonials add column if not exists display_order integer not null default 0;
insert into cms_testimonials (student_name, role_fr, role_ar, testimonial_text_fr, testimonial_text_ar, approved, display_order)
select * from (values
  ('Karim Benali', 'Diplômé en cuisine hôtelière, chef cuisinier', 'خريج الطبخ الفندقي، رئيس طهاة حالياً', 'Les ateliers pratiques m’ont donné la confiance nécessaire et les formateurs […] m’ont transmis la rigueur. J’ai trouvé mon travail de chef de partie immédiatement après mon stage.', 'التكوين التطبيقي والتدريبات اليومية منحتني ثقة مطلقة بالنفس. المكونون مهنيون رائعون علمونا الانضباط والصرامة الفندقية، وحصلت على وظيفتي في مطعم شهير عقب انتهاء التربص.', true, 1),
  ('Amel Mansouri', 'Diplômée en pâtisserie, créatrice d’un atelier sucré', 'خريجة الحلويات، صاحبة محل حلويات خاص', 'En plus d’apprendre les bases du CAP, j’ai pu me perfectionner lors des ateliers de cake design. Aujourd’hui, j’ai ma propre entreprise de gâteaux d’exception de chez moi.', 'لم نتعلم فقط أساسيات تخصص الحلويات بل احترفنا معهم الديكور العصري وتزيين كعكات المناسبات. اليوم أملك اسمي التجاري ومشروعي الخاص.', true, 2),
  ('Yacine Merari', 'Ancien élève du CAP Réception, agent de conciergerie', 'خريج الاستقبال الفندقي، موظف استقبال', 'Les cours sur les logiciels hôteliers et le jeu de rôle en conditions d’accueil réelles ont fait toute la différence lors de mes entretiens d’embauche.', 'دروس برمجيات الاستقبال ومحاكاة العلاقات مع الزبائن بالمدرسة صنعت الفارق التام لي في مقابلات التوظيف بالفنادق الكبرى.', true, 3)
) as v(student_name, role_fr, role_ar, testimonial_text_fr, testimonial_text_ar, approved, display_order)
where not exists (select 1 from cms_testimonials);
-- The homepage wording (edited from the old site) replaces the old seed, unless someone already changed it.
update cms_testimonials set role_fr = 'Diplômé en cuisine hôtelière, chef cuisinier', role_ar = 'خريج الطبخ الفندقي، رئيس طهاة حالياً', testimonial_text_fr = 'Les ateliers pratiques m’ont donné la confiance nécessaire et les formateurs […] m’ont transmis la rigueur. J’ai trouvé mon travail de chef de partie immédiatement après mon stage.', testimonial_text_ar = 'التكوين التطبيقي والتدريبات اليومية منحتني ثقة مطلقة بالنفس. المكونون مهنيون رائعون علمونا الانضباط والصرامة الفندقية، وحصلت على وظيفتي في مطعم شهير عقب انتهاء التربص.'
  where student_name = 'Karim Benali' and testimonial_text_fr = '“Une expérience extraordinaire à l’École Iliade. Les ateliers pratiques m’ont donné la confiance nécessaire et les formateurs, tous issus de grands hôtels, m’ont transmis la rigueur. J’ai trouvé mon travail de Chef de partie immédiatement après mon stage !”';
update cms_testimonials set role_fr = 'Diplômée en pâtisserie, créatrice d’un atelier sucré', role_ar = 'خريجة الحلويات، صاحبة محل حلويات خاص', testimonial_text_fr = 'En plus d’apprendre les bases du CAP, j’ai pu me perfectionner lors des ateliers de cake design. Aujourd’hui, j’ai ma propre entreprise de gâteaux d’exception de chez moi.', testimonial_text_ar = 'لم نتعلم فقط أساسيات تخصص الحلويات بل احترفنا معهم الديكور العصري وتزيين كعكات المناسبات. اليوم أملك اسمي التجاري ومشروعي الخاص.'
  where student_name = 'Amel Mansouri' and testimonial_text_fr = '“Les formateurs d’Iliade sont d’une patience et d’une compétence remarquables. En plus d’apprendre les bases du CAP, j’ai pu me perfectionner lors des ateliers de Cake Design. Aujourd’hui, j’ai ma propre entreprise de gâteaux d’exception de chez moi et les commandes ne désemplissent pas.”';
update cms_testimonials set role_fr = 'Ancien élève du CAP Réception, agent de conciergerie', role_ar = 'خريج الاستقبال الفندقي، موظف استقبال', testimonial_text_fr = 'Les cours sur les logiciels hôteliers et le jeu de rôle en conditions d’accueil réelles ont fait toute la différence lors de mes entretiens d’embauche.', testimonial_text_ar = 'دروس برمجيات الاستقبال ومحاكاة العلاقات مع الزبائن بالمدرسة صنعت الفارق التام لي في مقابلات التوظيف بالفنادق الكبرى.'
  where student_name = 'Yacine Merari' and testimonial_text_fr = '“Je recommande vivement l’École Iliade. C’est la référence absolue en Algérie pour l’hôtellerie. Les cours sur les logiciels hôteliers et le jeu de rôle en conditions d’accueil réelles ont fait toute la différence lors de mes entretiens d’embauche.”';

-- 3. News (Actualités) ------------------------------------------------------------
create table if not exists cms_news (
  id text primary key,
  published_on date not null default current_date,
  title_fr text not null,
  title_ar text not null,
  content_fr text not null default '',
  content_ar text not null default '',
  category_fr text not null default '',
  category_ar text not null default '',
  image text,
  status text not null default 'Published' check (status in ('Draft', 'Published')),
  created_at timestamptz default now()
);
alter table cms_news enable row level security;
insert into cms_news (id, published_on, title_fr, title_ar, content_fr, content_ar, category_fr, category_ar, image, status) values
  ('news-1', '2026-05-20', 'Nouvelle Session de Formation 2026', 'افتتاح التسجيلات للدورة التدريبية الجديدة 2026', 'Les inscriptions sont désormais officiellement ouvertes pour les nouvelles promotions en Cuisine Hôtelière, Pâtisserie, Réception, et Formations à la carte. Bénéficiez d’un cursus 100% pratique encadré par des professionnels du métier. Les places sont limitées afin de garantir un encadrement personnalisé à chaque étudiant. Déposez votre candidature en ligne dès aujourd’hui !', 'يسر مدرسة إيلياد الإعلان عن فتح باب التسجيلات للموسم التدريبي الجديد في تخصصات الطبخ الفندقي، الحلويات، الاستقبال الفندقي، وعون HSE وباقي التخصصات. نضمن لكم تكويناً عالي المستوى، تطبيقياً بالكامل، مع مرافقة لتوفير التربص التطبيقي. يرجى التقديم عبر استمارة التسجيل في الموقع لضمان حجز مقعدكم.', 'Sessions', 'دورات جديدة', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800', 'Published'),
  ('news-2', '2026-05-15', 'Atelier Intensif de Cake Design Artistique', 'ورشة عمل مكثفة وحصرية لتزيين الكعك الفني', 'Participez à notre prochain atelier pratique animé par des experts de la pâtisserie événementielle. Apprenez le lissage parfait à angles droits, le drapage de la pâte à sucre de haute qualité et le modelage tridimensionnel créatif. Cet atelier est idéal pour les amateurs désireux de lancer leur activité de chez eux ou pour les boulangers-pâtissiers cherchant une spécialisation de prestige.', 'انضموا إلينا في ورشة العمل المكثفة لتصميم وتزيين كعكات المناسبات وأعراس الأحلام. تعلموا تحضير الكريات والحشوات الثابتة والمقاومة للحرارة، التمليس الحاد المثالي، التغليف الإبداعي بدون شقوق وصناعة الورود والمجسمات باليدين. تدريب تطبيقي بالكامل بأدوات حقيقية وشهادة في نهاية الورشة.', 'Atelier', 'ورشة عمل', 'https://images.unsplash.com/photo-1461088945293-0c17689e48ac?auto=format&fit=crop&q=80&w=800', 'Published'),
  ('news-3', '2026-05-10', 'Promotion Étudiante et Facilités de Paiement', 'تخفيضات وتسهيلات استثنائية في الدفع للطلبة', 'Dans le but de rendre l’enseignement professionnel d’excellence accessible à tous les jeunes talents en Algérie, École Iliade propose désormais des facilités de paiement échelonnées sans frais supplémentaires pour l’ensemble de ses diplômes CAP. Des tarifs d’inscriptions réduits sont également réservés pour les dépôts administratifs de groupe d’étudiants. Contactez notre secrétariat via WhatsApp pour en savoir plus.', 'إيماناً منا بتمكين الشباب الجزائري الموهوب وتسهيل ولوجهم نحو التميز المهني، يسعدنا تفعيل نظام الدفع بالتقسيط المريح والمجزأ على دفعات طيلة فترة الدراسة بدون أي رسوم إضافية لجميع تخصصات شهادة الكفاءة المهنية ومختلف التأهيلات. تواصلوا مع إدارة مدرسة إيلياد عبر واتساب لتفاصيل أوسع.', 'Promotion', 'تسهيلات الدفع', 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=800', 'Published')
on conflict (id) do nothing;

-- 4. Contact details shown in the header, footer, contact page and receipt -------
create table if not exists cms_site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);
alter table cms_site_settings enable row level security;
insert into cms_site_settings (key, value) values ('contact', '{"phone1":"0542 89 07 03","phone2":"0697 64 89 80","whatsapp":"0542 89 07 03","email":"contact@ecoleiliade.com","address_fr":"Résidence NUMIDIA, Rue Mahfoudi Fatah, Edimco, Béjaïa 06000","address_ar":"إقامة نوميديا، شارع محفوظي فاتح، إديمكو، بجاية 06000","hours_fr":"Du dimanche au jeudi, de 8 h à 17 h","hours_ar":"من الأحد إلى الخميس، من 8:00 إلى 17:00","facebook":"https://www.facebook.com/p/%C3%89cole-Iliade-100086708725102/"}'::jsonb)
on conflict (key) do nothing;

-- 5. Who can read and write --------------------------------------------------------
drop policy if exists "Public read news" on cms_news;
create policy "Public read news" on cms_news for select using (status = 'Published');
drop policy if exists "Staff manage" on cms_news;
create policy "Staff manage" on cms_news for all to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "Public read settings" on cms_site_settings;
create policy "Public read settings" on cms_site_settings for select using (true);
drop policy if exists "Staff manage" on cms_site_settings;
create policy "Staff manage" on cms_site_settings for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- The history tab lists what staff changed; staff need to read it, not only admins.
drop policy if exists "Admins read audit" on cms_audit_logs;
drop policy if exists "Staff read audit" on cms_audit_logs;
create policy "Staff read audit" on cms_audit_logs for select to authenticated using (public.is_staff());

commit;
