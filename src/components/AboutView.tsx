import React from 'react';
import { 
  Target, 
  Eye, 
  Award, 
  CheckCircle2, 
  GraduationCap, 
  UtensilsCrossed, 
  Users, 
  Building2, 
  Sparkles, 
  Quote, 
  ShieldCheck, 
  ChefHat, 
  Compass, 
  MapPin, 
  HeartHandshake
} from 'lucide-react';
import { Language } from '../types';

interface AboutViewProps {
  language: Language;
}

export default function AboutView({ language }: AboutViewProps) {
  const isRtl = language === 'ar';

  // Academic statistics
  const stats = [
    {
      icon: <GraduationCap className="w-6 h-6 text-gold" />,
      number: "98%",
      label: { fr: "Taux d'insertion", ar: "نسبة توظيف الخريجين" },
      desc: { fr: "Intégration directe après l'obtention du diplôme.", ar: "اندماج مهني مباشر فور التخرج." }
    },
    {
      icon: <ChefHat className="w-6 h-6 text-gold" />,
      number: "15+",
      label: { fr: "Chefs & Formateurs", ar: "أساتذة وطهاة خبراء" },
      desc: { fr: "Professionnels en activité issus de grands hôtels.", ar: "نخبة من طهاة الفنادق الفخمة." }
    },
    {
      icon: <Users className="w-6 h-6 text-gold" />,
      number: "2500+",
      label: { fr: "Lauréats Diplômés", ar: "خريج وخريجة" },
      desc: { fr: "Une communauté active et influente de diplômés.", ar: "مجتمع خريجين نشط ومتميز." }
    },
    {
      icon: <Building2 className="w-6 h-6 text-gold" />,
      number: "3",
      label: { fr: "Laboratoires Pro", ar: "أجنحة وورش عمل" },
      desc: { fr: "Cuisine pro, atelier pâtisserie et réception mock-up.", ar: "مطبخ احترافي، ورشة حلويات، وقاعة استقبال." }
    }
  ];

  // Core Pillars of Excellence
  const pillars = [
    {
      icon: <UtensilsCrossed className="w-7 h-7 text-gold-hover" />,
      title: { fr: "Pratique immersive à 80%", ar: "التدريب الميداني بنسبة 80%" },
      desc: {
        fr: "Nos étudiants passent la majorité de leur temps dans nos laboratoires équipés, manipulant des matières premières de premier choix sous la supervision constante de nos chefs formateurs.",
        ar: "يقضي طلابنا معظم ساعات التدريب في ورشات الطهي والحلويات، مستخدمين أدوات حقيقية ومواد أولية ممتازة لتعلم خبايا المهنة بشكل ملموس."
      }
    },
    {
      icon: <Award className="w-7 h-7 text-gold-hover" />,
      title: { fr: "Programmes agréés par l'État", ar: "مناهج معتمدة رسمياً" },
      desc: {
        fr: "Nos formations mènent à des diplômes d'État (CAP, etc.) hautement valorisés sur le marché national, avec une reconnaissance académique totale garantissant le succès de votre carrière.",
        ar: "جميع تخصصاتنا مكللة بشهادات دولة (شهادة الكفاءة المهنية وغيرها) معترف بها رسمياً وتفتح آفاق التوظيف أو الترقية المهنية محلياً ودولياً."
      }
    },
    {
      icon: <HeartHandshake className="w-7 h-7 text-gold-hover" />,
      title: { fr: "Accompagnement de carrière", ar: "مرافقة مهنية شاملة" },
      desc: {
        fr: "De la préparation du CV à l'aide au placement pour les stages professionnels, nous guidons nos étudiants pas à pas vers des contrats au sein d'hôtels, restaurants et structures de renom.",
        ar: "نرافق طلابنا خطوة بخطوة، بدءاً من صياغة السيرة الذاتية المهنية ووصولاً إلى توفير فرص تربص ممتازة في أرقى الفنادق والمطاعم السياحية."
      }
    }
  ];

  // Infrastructure items
  const infrastructures = [
    {
      title: { fr: "La Cuisine Pédagogique Professionnelle", ar: "المطبخ البيداغوجي الاحترافي" },
      desc: {
        fr: "Un espace calqué sur les cuisines des grands hôtels. Doté de pianos de cuisson en inox, fours à convection professionnels et postes individuels pour une autonomie complète dès le premier jour.",
        ar: "مساحة محاكاة كاملة للمطابخ الفندقية الكبرى، مجهزة بأحدث أفران الطهي الاحترافية، أسطح عمل من الفولاذ المقاوم للصدأ (inox) ومحطات عمل فردية لكل طالب."
      },
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: { fr: "Le Laboratoire de Pâtisserie Fine", ar: "ورشة الحلويات الفاخرة" },
      desc: {
        fr: "Un laboratoire dédié à la maîtrise du travail du chocolat, des pâtes de base, des crèmes et des entremets modernes. Conçu pour inculquer la précision millimétrique propre aux grands pâtissiers.",
        ar: "ورشة متكاملة لتعليم فن صناعة الحلويات، الشوكولاطة، العجائن والمخبوزات العصرية، صممت خصيصاً لتعليم الطلاب دقة المقادير ولمسات التزيين الفاخرة."
      },
      image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: { fr: "Espace de Réception & Service", ar: "جناح الاستقبال والخدمة الفندقية" },
      desc: {
        fr: "Un espace de simulation hôtelière comprenant un comptoir d'accueil et des tables de banquet pour enseigner les techniques de service de prestige, l'accueil client et l'art de la table.",
        ar: "جناح مخصص لمحاكاة الاستقبال الفندقي، خدمة الطاولات الراقية والإتيكيت لتعليم الطلاب كيفية التعامل مع كبار الزوار وتنظيم المآدب والحفلات الفخمة."
      },
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"
    }
  ];

  // Values Section
  const values = [
    {
      title: { fr: 'Excellence', ar: 'التميز والريادة' },
      desc: { 
        fr: 'Nous visons les plus hauts standards dans l’enseignement culinaire et l’accueil de prestige.', 
        ar: 'نسعى دوماً لتقديم أرفع مستويات المعرفة الميدانية والتدريب الفندقي الفاخر.' 
      }
    },
    {
      title: { fr: 'Discipline', ar: 'الانضباط والاتزان' },
      desc: { 
        fr: 'La rigueur, le sens du détail et la ponctualité sont les clés du succès en hôtellerie.', 
        ar: 'الالتزام التام بالمواعيد، والاعتناء بأدق تفاصيل المظهر والخدمة هي سبل النجاح.' 
      }
    },
    {
      title: { fr: 'Professionnalisme', ar: 'الاحترافية المهنية' },
      desc: { 
        fr: 'Tous nos étudiants apprennent à interagir selon l’éthique et les codes de l’industrie.', 
        ar: 'يتدرب طلابنا على التفاعل واللباقة المهنية الأخلاقية مع كبار النزلاء والزبائن.' 
      }
    },
    {
      title: { fr: 'Innovation', ar: 'الابتكار والتجدد' },
      desc: { 
        fr: 'Nous allions techniques traditionnelles et tendances modernes de la gastronomie internationale.', 
        ar: 'نمزج بخفة بين عمق المطبخ التقليدي وأحدث تقنيات تقديم الأطعمة المعاصرة.' 
      }
    },
    {
      title: { fr: 'Respect', ar: 'الاحترام والتقدير' },
      desc: { 
        fr: 'La base du travail en équipe dans les brigades de cuisine ou l’administration d’accueil.', 
        ar: 'احترام زملاء المهنة وروح عمل الفرق في المطابخ والفنادق هو حجر أساس بيئتنا.' 
      }
    }
  ];

  // Administration quality guarantees
  const engagements = [
    { fr: 'Une formation certifiée d\'État garantissant votre reconnaissance officielle', ar: 'تكوين ذو جودة عالية مرخص ومعتمد رسمياً من الدولة الجزائرية' },
    { fr: 'Matières premières d\'excellence fournies pour chaque session pratique', ar: 'توفير مواد أولية ممتازة ومن الدرجة الأولى لكل حصة تطبيقية' },
    { fr: 'Accompagnement intensif pour l\'intégration professionnelle et l\'accès aux stages', ar: 'مرافقة فردية مكثفة لتسهيل الحصول على تربصات وعقود عمل ممتازة' },
    { fr: 'Groupes d\'apprentissage restreints pour garantir l\'attention du formateur', ar: 'أفواج دراسية محدودة العدد لضمان المتابعة الفردية الدقيقة من الأستاذ' },
    { fr: 'Intégration des standards d\'hygiène stricts (HACCP) dès le premier jour', ar: 'تلقين معايير النظافة والسلامة العالمية (HACCP) منذ اليوم الأول' }
  ];

  return (
    <div id="about-page-container" className="pt-24 pb-16 md:pt-32 md:pb-24 animate-fade-in font-sans overflow-x-hidden">
      
      {/* 1. HERO SECTION WITH RICH TEXTURE & GRADIENT */}
      <section className="relative bg-gradient-to-br from-navy to-navy-dark text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden rounded-b-[40px] shadow-lg mb-16">
        {/* Subtle geometric glowing overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.12),transparent_50%)]" />
        <div className="absolute -top-12 -right-12 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/15 border border-gold/30 rounded-full text-gold text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isRtl ? 'بوابة الموثوقية والمقاييس' : 'NOTRE ÉTABLISSEMENT'}</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white mb-6 leading-tight">
            {isRtl ? 'نبذة عن مدرسة إيلياد الفندقية' : 'À propos de l’École Iliade'}
          </h1>
          
          <div className="w-24 h-1 bg-gold mx-auto my-6 rounded-full" />
          
          <p className="text-sm sm:text-lg max-w-3xl mx-auto text-white/80 leading-relaxed font-light">
            {isRtl 
              ? 'مؤسسة رائدة في التعليم والتدريب المهني المعتمد من طرف الدولة، مخصصة كلياً لعلوم وفنون المطبخ، صناعة الحلويات، وتسيير الاستقبال الفندقي الفاخر بمدينة بجاية.'
              : 'Établissement d’excellence agréé par l’État, École Iliade forme avec rigueur et passion les futurs chefs de file de la gastronomie, de la pâtisserie fine et du service hôtelier de prestige.'}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2. STATS SECTION (GLASS CARD LOOK) */}
        <section id="key-stats-section" className="relative z-20 -mt-24 mb-20">
          <div className="bg-white rounded-3xl border border-navy/5 shadow-xl p-8 sm:p-10">
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 lg:divide-x lg:divide-navy/5 divide-navy/5 ${isRtl ? 'lg:divide-x-reverse' : ''}`}>
              {stats.map((s, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col gap-2 text-center sm:text-left ${isRtl ? 'sm:text-right lg:pr-8' : 'lg:pl-8'} ${idx > 0 && 'pt-6 sm:pt-0'}`}
                >
                  <div className="mx-auto sm:mx-0 w-11 h-11 bg-gold/10 rounded-xl flex items-center justify-center mb-1">
                    {s.icon}
                  </div>
                  <span className="text-3xl sm:text-4xl font-serif font-bold text-navy tracking-tight">{s.number}</span>
                  <h3 className="text-sm font-bold text-navy tracking-wide uppercase">{s.label[language]}</h3>
                  <p className="text-xs text-slate">{s.desc[language]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. DUAL COLUMN: WHO WE ARE STORY */}
        <section id="story-section" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2">
              <Compass className="w-5 h-5 text-gold-hover" />
              <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
                {isRtl ? 'قصة نجاح التميز' : 'NOTRE HISTOIRE & PHILOSOPHIE'}
              </span>
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-navy leading-tight">
              {isRtl ? 'تأسست لبناء جيل من المحترفين القادرين على اعتلاء الصدارة' : 'Une académie culinaire conçue pour propulser votre avenir professionnel'}
            </h2>
            
            <div className="w-16 h-1 bg-gold rounded-full" />
            
            <div className="text-xs sm:text-sm text-slate flex flex-col gap-4 leading-relaxed font-sans">
              <p>
                {isRtl 
                  ? 'انطلقت مدرسة إيلياد الفندقية في مدينة بجاية تلبيةً للطلب المتنامي على الكفاءات الحقيقية في قطاع السياحة والمطاعم الفخمة. نحن نؤمن بأن فن الطهي وإدارة الفنادق ليسا مجرد وظائف عادية، بل هما علم وفن ومهارات دقيقة تُكتسب بالتدريب البيداغوجي الصارم والتجربة المباشرة.'
                  : 'Née au cœur de Béjaïa pour pallier le besoin croissant de professionnels qualifiés dans la haute gastronomie et le service, l’École Iliade a développé une pédagogie unique. Nous considérons l’art de la table et la brigade de cuisine comme des disciplines d’excellence exigeant technicité, rigueur et créativité.'}
              </p>
              <p>
                {isRtl 
                  ? 'تتميز مدرستنا باعتماد منهجية التدريب العملي المباشر. يتعلم الطلاب في بيئة عمل حقيقية تماماً، حيث يحظى كل مسجل بفرصة الإشراف الفردي من طرف أساتذة وطهاة كبار يملكون سنوات طويلة من الخبرة في إدارة مطابخ الفنادق والمطاعم الراقية، مما يعبد لهم طريق النجاح والريادة.'
                  : 'Notre force réside dans une immersion pratique immédiate. Nos étudiants n’observent pas simplement, ils font. Guidés par des chefs formateurs issus d’établissements haut de gamme, ils acquièrent les automatismes, la rigueur et le savoir-être indispensables pour se démarquer dans l’industrie hôtelière.'}
              </p>
            </div>

            {/* Micro-features checklist under the story */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-navy/5 pt-6 mt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-hover" />
                <span className="text-xs font-semibold text-navy">{isRtl ? 'شهادات دولة معتمدة رسمياً' : 'Diplômes reconnus par l\'État'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-hover" />
                <span className="text-xs font-semibold text-navy">{isRtl ? 'تجهيزات مطبخية بمواصفات دولية' : 'Laboratoires de pointe en inox'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-hover" />
                <span className="text-xs font-semibold text-navy">{isRtl ? 'طاقم تدريس مكون من طهاة خبراء' : 'Chefs issus de l’hôtellerie de luxe'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-hover" />
                <span className="text-xs font-semibold text-navy">{isRtl ? 'شراكات توظيف وطنية واسعة' : 'Réseau exclusif de partenaires'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl border-4 border-white relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800" 
                alt="École Iliade Professional Culinary Arts Training" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Elegant design layout decorations */}
            <div className="absolute -bottom-8 -right-8 w-44 h-44 bg-gold/10 rounded-full blur-3xl z-0" />
            <div className="absolute -top-8 -left-8 w-44 h-44 bg-navy/10 rounded-full blur-3xl z-0" />
          </div>
        </section>

        {/* 4. THREE PILLARS OF EXCELLENCE */}
        <section id="pillars-section" className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
              {isRtl ? 'الركائز المهنية للمدرسة' : 'LES TROIS PILIERS DE NOTRE SUCCÈS'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-2">
              {isRtl ? 'الركائز الأساسية لتعليم متفوق' : 'Nos trois piliers d’excellence'}
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto my-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((p, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 rounded-2xl border border-navy/5 shadow-sm hover:shadow-md hover:border-gold/30 transition-all duration-300 flex flex-col gap-4 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-[100px] transition-all group-hover:bg-gold/10" />
                <div className="w-12 h-12 bg-gold/10 text-gold-hover rounded-xl flex items-center justify-center shrink-0">
                  {p.icon}
                </div>
                <h3 className="text-base sm:text-lg font-serif font-bold text-navy">{p.title[language]}</h3>
                <p className="text-xs text-slate leading-relaxed font-sans">{p.desc[language]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. INFRASTRUCTURE & LAB TOUR */}
        <section id="infrastructure-section" className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
              {isRtl ? 'جولة في كواليس الإعداد' : 'ESPACES DE FORMATION'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-2">
              {isRtl ? 'ورشات وأجنحة مجهزة بأعلى المعايير' : 'Infrastructures professionnelles haut de gamme'}
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto my-3" />
            <p className="text-xs text-slate">
              {isRtl 
                ? 'لأن المعرفة النظرية لا تكفي، وفرنا لطلابنا بيئة تدريب مطابقة تماماً للمطابخ والمؤسسات السياحية الحقيقية.' 
                : 'Parce que l’excellence exige du matériel professionnel, nous mettons à votre disposition des laboratoires identiques aux cuisines des grands chefs.'}
            </p>
          </div>

          <div className="flex flex-col gap-12">
            {infrastructures.map((infra, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-3xl border border-navy/5 shadow-sm hover:shadow-md transition-all duration-300 ${isEven ? '' : 'lg:flex-row-reverse'}`}
                >
                  {/* Image Div */}
                  <div className={`lg:col-span-5 relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <img 
                      src={infra.image} 
                      alt={infra.title[language]} 
                      className="w-full h-full object-cover hover:scale-105 transition-all duration-500" 
                    />
                  </div>
                  
                  {/* Text Div */}
                  <div className={`lg:col-span-7 flex flex-col gap-4 ${isEven ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'}`}>
                    <div className="w-8 h-8 rounded-full bg-gold/10 text-gold-hover font-serif font-bold text-xs flex items-center justify-center">
                      0{idx + 1}
                    </div>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-navy">{infra.title[language]}</h3>
                    <p className="text-xs sm:text-sm text-slate leading-relaxed font-sans">{infra.desc[language]}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. VISION & MISSION CARDS */}
        <section id="mission-vision-section" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          
          {/* Mission Card */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-navy/5 shadow-sm flex flex-col gap-4 hover:shadow-md transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gold/10 text-gold-hover rounded-xl shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy">
                {isRtl ? 'رسالتنا النبيلة' : 'Notre Mission'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate leading-relaxed font-sans">
              {isRtl 
                ? 'تتلخص رسالتنا في مدرسة إيلياد في تمكين وتدريب واكتشاف المواهب الجزائرية الشابة وتأهيلها بحرفية فائقة لتلبية أرقى المعايير الدولية والوطنية في الفندقة والطهي والابتكار الخدمي، مما يضمن لهم سرعة الإدماج الوظيفي.'
                : 'Notre mission est d’identifier, de guider et de perfectionner les talents culinaires et hôteliers en Algérie. Nous nous engageons à offrir une formation rigoureuse, en parfaite harmonie avec les besoins du marché, pour maximiser l’insertion professionnelle immédiate de nos étudiants.'}
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-navy/5 shadow-sm flex flex-col gap-4 hover:shadow-md transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-navy/5 text-navy rounded-xl shrink-0">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy">
                {isRtl ? 'رؤيتنا المستقبلية' : 'Notre Vision'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate leading-relaxed font-sans">
              {isRtl 
                ? 'نسعى لأن نكون المرجع الرائد والأكثر موثوقية وجودة في شمال إفريقيا للفندقة والطهي، من خلال بناء بيئة تعليمية ذكية، تفاعلية وعملية بالدرجة الأولى تديرها طاقات وخبرات مهنية محترفة.'
                : 'Devenir le pôle de formation de référence en Algérie pour les arts de la table et l’hôtellerie culinaire. Nous aspirons à élever continuellement le niveau des enseignements pour que nos lauréats rayonnent dans les plus prestigieux établissements hôteliers d’Algérie et du monde entier.'}
            </p>
          </div>

        </section>

        {/* 7. CORE VALUES */}
        <section id="values-section" className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
              {isRtl ? 'هوية وسلوك المدرسة' : 'FONDATIONS DE NOTRE PHILOSOPHIE'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-2">
              {isRtl ? 'قيمنا الأخلاقية والمهنية السامية' : 'Nos Valeurs Fondatrices'}
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto my-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((v, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 rounded-xl border border-navy/5 text-center shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-gold/10 text-gold-hover flex items-center justify-center mx-auto mb-3 font-serif font-bold text-sm">
                  {idx + 1}
                </div>
                <h3 className="text-sm sm:text-base font-bold font-serif text-navy">
                  {v.title[language]}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate mt-2 leading-relaxed font-sans">
                  {v.desc[language]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. DIRECTOR'S WORDS */}
        <section id="directors-words" className="bg-white p-8 sm:p-12 rounded-3xl border border-navy/5 shadow-md mb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-[100px]" />
          
          <div className="flex flex-col gap-6 relative z-10">
            <div className="flex items-center gap-2">
              <Quote className="w-8 h-8 text-gold shrink-0" />
              <span className="text-xs font-bold text-gold-hover uppercase tracking-widest">{isRtl ? 'رسالة إدارة المدرسة' : 'Le mot de la direction'}</span>
            </div>
            
            <blockquote className="text-sm sm:text-base font-serif italic text-navy leading-relaxed">
              {isRtl 
                ? '« إن النجاح في قطاع الضيافة والطهي الفاخر يتخطى تعلم الوصفات الجاهزة. إنه يتعلق أساساً بشغف الابتكار، صقل الانضباط، والاهتمام بأدق التفاصيل الخدمية. نحن في مدرسة إيلياد لا نمنح شهادات فحسب، بل نسلح الطالب بمهنة حياة ومسار مهني ومهارات تميز تصنع فارقاً مهنياً ملموساً. نرحب بكم جميعاً في رحاب مدرستنا لنبني معاً مستقبل نجاحكم الباهر. »'
                : '« Apprendre l’art culinaire et la rigueur hôtelière est un projet de vie. À l’École Iliade, notre ambition dépasse le cadre académique : nous cherchons à forger des personnalités fières, disciplinées et prêtes à relever les défis de l’excellence internationale. Nous ne décernons pas simplement des diplômes, nous transmettons un artisanat de vie de grande valeur. »'}
            </blockquote>
            
            <div className="border-t border-navy/5 pt-4 mt-2">
              <h4 className="text-sm font-bold text-navy font-serif">Direction Pédagogique École Iliade</h4>
              <p className="text-[10px] text-slate uppercase tracking-wider">{isRtl ? 'حرم إديمكو، بجاية' : 'Edimco Campus, Béjaïa'}</p>
            </div>
          </div>
        </section>

        {/* 9. DETAILED ENGAGEMENTS & QUALITY CHARTER */}
        <section id="engagements-section" className="bg-navy text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl z-0" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-gold text-[10px] font-bold uppercase tracking-wider w-fit">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{isRtl ? 'مواثيق ومصداقية الإدارة' : 'CHARTE QUALITÉ & SÉCURITÉ'}</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-serif font-bold leading-snug">
                {isRtl ? 'التزاماتنا الصارمة تجاه كافة طلبة إيلياد' : 'Nos cinq grands engagements qualité'}
              </h2>
              
              <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                {isRtl 
                  ? 'لا نعد الطلاب بالفراغ. نلتزم التزاماً إدارياً وقانونياً بتوفير بيئة تعليمية مطابقة للشروط الوزارية وميسرة للنجاح.'
                  : 'Parce que votre avenir professionnel est notre seule priorité, nous nous soumettons à une charte qualité exigeante, garantissant des cours fluides, professionnels et pleinement conformes aux attentes.'}
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              {engagements.map((eng, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white/5 py-3 px-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-sans font-medium leading-relaxed">
                    {eng[language]}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
