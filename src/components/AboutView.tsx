import React from 'react';
import { Target, Eye, ShieldCheck, Award, Heart, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface AboutViewProps {
  language: Language;
}

export default function AboutView({ language }: AboutViewProps) {
  const isRtl = language === 'ar';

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

  const engagements = [
    { fr: 'Une formation de qualité certifiée par l’État', ar: 'تكوين ذو جودة عالية ومرخص رسمياً من الدولة الجزائرية' },
    { fr: 'Un accompagnement continu de chaque étudiant', ar: 'مرافقة فردية مستمرة ومثابرة لكل طالب طيلة مساره' },
    { fr: 'Des ateliers équipés et des matières de premier choix', ar: 'ورشات عمل مطبخية مجهزة بكامل الأدوات والمستلزمات الحقيقية' },
    { fr: 'Des programmes réactualisés d’après les besoins du marché', ar: 'مناهج تدريبية محدثة دورياً لتلائم متطلبات التشغيل الحيوية' },
    { fr: 'Une maufacture d’insertion professionnelle d’excellence', ar: 'تسهيل ومساعدة شاملة لإدماج الخريجين بالمطاعم والفنادق الفخمة' }
  ];

  return (
    <div id="about-page-container" className="pt-24 pb-16 md:pt-32 md:pb-24 animate-fade-in font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
            {isRtl ? 'بوابة الموثوقية والمقاييس' : 'NOTRE ÉTABLISSEMENT'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-navy mt-2">
            {isRtl ? 'حول مدرسة إيلياد — À propos' : 'À propos de École Iliade'}
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto my-4 rounded-full"></div>
          <p className="text-sm sm:text-base text-slate leading-relaxed">
            {isRtl 
              ? 'مدرسة إيلياد هي مؤسسة تعليم وتدريب مهني معتمدة ومرخصة من طرف الدولة، متخصصة كلياً في علوم وفنون المطبخ، صناعة الحلويات، وتسيير الاستقبال الفندقي والسياحي.'
              : 'École Iliade est un établissement de formation professionnelle agréé par l’État, spécialisé dans les métiers de l’hôtellerie, de la restauration, du tourisme et des services.'}
          </p>
        </div>

        {/* 2-Column Split: Mission & Vision */}
        <div id="mission-vision-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-navy/5">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-gold/10 text-gold-hover rounded-xl">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy">
                {isRtl ? 'رسالتنا النبيلة' : 'Notre Mission'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate leading-relaxed mb-6">
              {isRtl 
                ? 'تتلخص رسالتنا في مدرسة إيلياد في تمكين وتدريب واكتشاف المواهب الجزائرية الشابة وتأهيلها بحرفية فائقة لتلبية أرقى المعايير الدولية والوطنية في الفندقة والطهي والابتكار الخدمي، مما يضمن لهم سرعة الإدماج الوظيفي.'
                : 'Notre mission est de former une nouvelle génération de professionnels compétents, qualifiés et prêts à intégrer le marché du travail local et international avec une grande assurance.'}
            </p>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-navy/5 text-navy rounded-xl">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy">
                {isRtl ? 'رؤيتنا المستقبلية' : 'Notre Vision'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate leading-relaxed">
              {isRtl 
                ? 'نسعى لأن نكون المرجع الرائد والأكثر موثوقية وجودة في شمال إفريقيا للفندقة والطهي، من خلال بناء بيئة تعليمية ذكية، تفاعلية وعملية بالدرجة الأولى تديرها طاقات وخبرات مهنية محترفة.'
                : 'Créer un environnement d’apprentissage moderne, pratique et professionnalisant permettant à chaque étudiant de développer son potentiel culinaire et commercial à son maximum.'}
            </p>
          </div>

          <div className="relative">
            <div className="rounded-xl overflow-hidden aspect-[4/3] shadow-lg border-2 border-white">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800" 
                alt="École Iliade Classroom Learning" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Soft decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-36 h-36 bg-gold/10 rounded-full blur-2xl z-0" />
            <div className="absolute -top-6 -left-6 w-36 h-36 bg-navy/10 rounded-full blur-2xl z-0" />
          </div>
        </div>

        {/* Values Section */}
        <div id="values-section" className="mb-20">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
              {isRtl ? 'هوية وسلوك المدرسة' : 'FONDATIONS DE NOTRE PHILOSOPHIE'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-1">
              {isRtl ? 'قيمنا الأخلاقية والمهنية السامية' : 'Nos Valeurs Fondatrices'}
            </h2>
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
                <p className="text-[11px] sm:text-xs text-slate mt-2 leading-relaxed">
                  {v.desc[language]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Engagements checklist section */}
        <div id="engagements-section" className="bg-navy text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl z-0"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-xs font-semibold text-gold uppercase tracking-wider">
                {isRtl ? 'مواثيق ومصداقية الإدارة' : 'CRÉDENCE ET GARANTIE'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold leading-snug">
                {isRtl ? 'التزاماتنا الصارمة تجاه كافة طلبة إيلياد' : 'Nos cinq grands engagements'}
              </h2>
              <p className="text-xs sm:text-sm text-white/70">
                {isRtl 
                  ? 'لا نعد الطلاب بالفراغ. نلتزم التزاماً إدارياً وقانونياً بتوفير بيئة تعليمية مطابقة للشروط الوزارية وميسرة للنجاح.'
                  : 'Nous mettons en place toutes les ressources modernes pour asseoir une transition fluide des études à l’emploi.'}
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              {engagements.map((eng, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white/5 py-3 px-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium">
                    {eng}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
