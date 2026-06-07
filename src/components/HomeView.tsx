import React, { useState, useEffect } from 'react';
import { 
  Award, ShieldCheck, CheckCircle2, Star, ArrowRight, ArrowLeft, 
  Heart, Sparkles, MessageSquare, Briefcase, GraduationCap, 
  MapPin, Phone, HelpCircle, Check, Play, User 
} from 'lucide-react';
import { Language, Screen, Formation } from '../types';
import { trustBadges, testimonials } from '../data';
import { motion } from 'motion/react';

// Motion Animation System Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

const floatAnimation = (delay: number) => ({
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 3.5,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut",
      delay: delay
    }
  }
});

const StarIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
    <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill="currentColor" />
  </svg>
);

const heroCards = [
  {
    id: 'patisserie',
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=800',
    title: { fr: 'Pâtisserie', ar: 'حلويات' }
  },
  {
    id: 'hotellerie',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    title: { fr: 'Hôtellerie', ar: 'فندقة' }
  },
  {
    id: 'gastronomie',
    image: 'https://images.unsplash.com/photo-1607247098731-5bf6416d2e8c?auto=format&fit=crop&q=80&w=800',
    title: { fr: 'Gastronomie', ar: 'فن الطبخ' }
  },
  {
    id: 'cuisine',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    title: { fr: 'Cuisine', ar: 'طبخ' }
  },
  {
    id: 'tourisme',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800',
    title: { fr: 'Tourisme', ar: 'سياحة' }
  }
];

interface HomeViewProps {
  language: Language;
  setCurrentScreen: (screen: Screen) => void;
  setSelectedFormationId: (id: string | null) => void;
  formations: Formation[];
}

const LAB_IMAGES = [
  'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800', // Professional Kitchen Lab
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800', // Pastry & Baking Lab
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800', // Premium Hotel Reception Reception Desk
  'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&q=80&w=800'  // Hospitality Banquet Hall
];

export default function HomeView({ language, setCurrentScreen, setSelectedFormationId, formations }: HomeViewProps) {
  const isRtl = language === 'ar';
  const featured = formations.slice(0, 4);

  // Background carousel active index
  const [carouselIndex, setCarouselIndex] = useState<number>(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % LAB_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Career Vocation Finder Quiz States
  const [quizStep, setQuizStep] = useState<number>(0); // 0 = start, 1 = Q1, 2 = Q2, 3 = Q3, 4 = recommendation
  const [quizScore, setQuizScore] = useState<Record<string, string>>({
    interest: '',
    rythm: '',
    goal: ''
  });

  const handleSelectFormation = (id: string) => {
    setSelectedFormationId(id);
    setCurrentScreen('formation-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Vocation Recommendation mapping logic helper
  const getRecommendedFormationId = () => {
    if (quizScore.interest === 'cuisine') {
      return 'cap-cuisine-hoteliere';
    } else if (quizScore.interest === 'patisserie') {
      return 'cap-patisserie';
    } else if (quizScore.interest === 'reception') {
      return 'cap-reception';
    } else {
      // HSE / Security or fallbacks
      return 'pizzaiolo';
    }
  };

  const recommendationId = getRecommendedFormationId();
  const recommendedFormation = formations.find(f => f.id === recommendationId);

  return (
    <div id="home-view-container" className="animate-fade-in text-slate-800">
      
      {/* 1. ACADEMIC PREMIUM HERO SECTION (Light Pristine) */}
      <section 
        id="hero-section" 
        className="relative pt-24 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-ivory bg-grid-pattern border-b border-slate-200/50"
      >
        {/* Subtle top accent gradient */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-navy/5 to-transparent pointer-events-none" />

        {/* Floating Figma elements */}
        {/* Solid red square floating near the top-center */}
        <div className="absolute top-16 left-[48%] w-5 h-5 bg-[#E62C4E] rounded-none animate-pulse pointer-events-none z-10" />

        {/* Elegant navy/gray zig-zag vector positioned in the top-right corner */}
        <div className="absolute top-16 right-[8%] w-24 h-12 opacity-30 pointer-events-none z-10 hidden sm:block">
          <svg viewBox="0 0 100 20" fill="none" stroke="#1D2A44" strokeWidth="2.5" strokeLinecap="round">
            <path d="M0,10 L15,0 L30,20 L45,0 L60,20 L75,0 L90,20 L100,10" />
          </svg>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column (45% on desktop: lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col gap-6 text-center lg:text-left">
              
              {/* Eyebrow */}
              <motion.span 
                variants={itemVariants} 
                className="text-luxury-gold uppercase font-bold text-xs tracking-widest block text-center lg:text-left"
              >
                {isRtl ? 'مدرسة تكوين مهني معتمدة' : 'École de Formation Professionnelle'}
              </motion.span>

              {/* Main Heading (56px size, serif typography) */}
              <motion.h1 
                variants={itemVariants}
                id="hero-headline" 
                className="text-3xl sm:text-4xl lg:text-[56px] lg:leading-[1.12] font-serif font-bold text-luxury-navy tracking-tight text-center lg:text-left"
              >
                {isRtl ? (
                  <>
                    شكلوا مستقبلكم في <span className="highlight-drawn text-luxury-navy">الفندقة</span>، فن الطهي ومهن السياحة.
                  </>
                ) : (
                  <>
                    Formez votre avenir dans l'hôtellerie, la <span className="highlight-drawn text-luxury-navy">gastronomie</span> et les métiers du tourisme.
                  </>
                )}
              </motion.h1>

              {/* Paragraph Description */}
              <motion.p 
                variants={itemVariants}
                id="hero-subheadline" 
                className="text-sm sm:text-base text-luxury-slate font-light leading-relaxed text-center lg:text-left max-w-xl mx-auto lg:mx-0"
              >
                {isRtl 
                  ? 'ترافقكم مدرسة إيلياد بتكوينات متميزة معتمدة من طرف الدولة، تجمع بين الصرامة الأكاديمية والتدريب التطبيقي في الورشات.'
                  : "L'École Iliade vous accompagne avec des formations d'excellence homologuées par l'État, alliant rigueur académique et immersion pratique en ateliers."}
              </motion.p>

              {/* CTA Buttons (Primary & Secondary) */}
              <motion.div 
                variants={itemVariants}
                id="hero-ctas" 
                className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start w-full mt-2"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  id="hero-primary-cta"
                  onClick={() => {
                    setCurrentScreen('formations');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto py-3.5 px-8 bg-luxury-gold hover:bg-luxury-gold-hover text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-full shadow-lg cursor-pointer text-center"
                >
                  {isRtl ? 'اكتشفوا التكوينات' : 'Découvrir les formations'}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  id="hero-secondary-cta"
                  onClick={() => {
                    setCurrentScreen('admission');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto py-3.5 px-8 border border-luxury-navy/20 hover:border-luxury-navy hover:bg-luxury-navy/5 text-luxury-navy text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-full cursor-pointer text-center"
                >
                  {isRtl ? 'طلب معلومات' : 'Demander des informations'}
                </motion.button>
              </motion.div>

              {/* Three Inline Trust Badges */}
              <motion.div 
                variants={itemVariants}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 pt-6 border-t border-slate-200/60 mt-4 w-full"
              >
                <div className="flex items-center gap-2 text-xs text-luxury-slate font-medium">
                  <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0" />
                  <span>{isRtl ? 'مؤسسة معتمدة من الدولة' : "Établissement agréé par l'État"}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-luxury-slate font-medium">
                  <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0" />
                  <span>{isRtl ? 'شهادات معترف بها ومعتمدة' : 'Diplômes reconnus & homologués'}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-luxury-slate font-medium">
                  <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0" />
                  <span>{isRtl ? '92% نسبة الإدماج المهني' : "92% d'insertion professionnelle"}</span>
                </div>
              </motion.div>

            </div>

            {/* Right Side Column (55% on desktop: lg:col-span-7) */}
            <div className="lg:col-span-7 relative mt-16 lg:mt-0 flex justify-center items-center overflow-visible w-full select-none">
              
              {/* DESKTOP VIEW: Floating overlapping mosaic (hidden on mobile) */}
              <div className="hidden lg:block relative w-full max-w-[620px] h-[580px] overflow-visible">
                {/* 4-Pointed Stars (Decorative Vectors) */}
                <StarIcon className="absolute top-[35px] left-[-20px] text-luxury-gold/45 w-6 h-6 animate-pulse z-20" />
                <StarIcon className="absolute top-[20px] right-[40px] text-luxury-gold/45 w-5 h-5 animate-pulse z-20" />
                <StarIcon className="absolute bottom-[100px] left-[-30px] text-luxury-gold/45 w-6 h-6 animate-pulse z-20" />
                <StarIcon className="absolute bottom-[30px] right-[-20px] text-luxury-gold/45 w-5.5 h-5.5 animate-pulse z-20" />
                
                {/* Floating Circular Badge: EXCELLENCE IN EVERY DETAIL */}
                <div className="absolute top-[-25px] left-[50%] -translate-x-1/2 w-24 h-24 z-30 bg-luxury-ivory rounded-full border border-luxury-gold/45 shadow-lg flex items-center justify-center pointer-events-none">
                  {/* Circular Text SVG */}
                  <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 animate-spin-slow">
                    <path id="badgePath" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" fill="none" />
                    <text className="text-[7.4px] font-extrabold fill-luxury-navy tracking-[0.1em] uppercase font-sans">
                      <textPath href="#badgePath" startOffset="0%">
                        EXCELLENCE • IN EVERY DETAIL •
                      </textPath>
                    </text>
                  </svg>
                  {/* Center Olive leaves */}
                  <span className="text-luxury-gold text-lg relative z-10">🌿</span>
                </div>

                {/* Card 1: Pâtisserie (Top-Left) */}
                <div className="absolute top-0 left-[5%] w-[42%] aspect-[4/3] rounded-[20px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-navy/5 bg-slate-100 z-10 hover:scale-[1.03] hover:-translate-y-1 hover:z-25 transition-all duration-300 group">
                  <img 
                    src={heroCards[0].image} 
                    alt={heroCards[0].title[language]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 bg-luxury-navy/95 text-white text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-lg border border-white/10 uppercase select-none z-20">
                    {language === 'ar' ? heroCards[0].title.ar : heroCards[0].title.fr}
                  </div>
                </div>

                {/* Card 2: Hôtellerie (Top-Right) */}
                <div className="absolute top-[40px] right-[5%] w-[40%] aspect-[4/3] rounded-[20px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-navy/5 bg-slate-100 z-10 hover:scale-[1.03] hover:-translate-y-1 hover:z-25 transition-all duration-300 group">
                  <img 
                    src={heroCards[1].image} 
                    alt={heroCards[1].title[language]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 bg-luxury-navy/95 text-white text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-lg border border-white/10 uppercase select-none z-20">
                    {language === 'ar' ? heroCards[1].title.ar : heroCards[1].title.fr}
                  </div>
                </div>

                {/* Card 3: Gastronomie (Middle-Left) */}
                <div className="absolute top-[180px] left-0 w-[42%] aspect-[4/3] rounded-[20px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-navy/5 bg-slate-100 z-10 hover:scale-[1.03] hover:-translate-y-1 hover:z-25 transition-all duration-300 group">
                  <img 
                    src={heroCards[2].image} 
                    alt={heroCards[2].title[language]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 bg-luxury-navy/95 text-white text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-lg border border-white/10 uppercase select-none z-20">
                    {language === 'ar' ? heroCards[2].title.ar : heroCards[2].title.fr}
                  </div>
                </div>

                {/* Card 4: Cuisine (Middle-Right) */}
                <div className="absolute top-[220px] right-[2%] w-[44%] aspect-[4/3] rounded-[20px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-navy/5 bg-slate-100 z-10 hover:scale-[1.03] hover:-translate-y-1 hover:z-25 transition-all duration-300 group">
                  <img 
                    src={heroCards[3].image} 
                    alt={heroCards[3].title[language]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 bg-luxury-navy/95 text-white text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-lg border border-white/10 uppercase select-none z-20">
                    {language === 'ar' ? heroCards[3].title.ar : heroCards[3].title.fr}
                  </div>
                </div>

                {/* Card 5: Tourisme (Bottom-Center) */}
                <div className="absolute top-[360px] left-[25%] w-[46%] aspect-[4/3] rounded-[20px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-navy/5 bg-slate-100 z-20 hover:scale-[1.03] hover:-translate-y-1 hover:z-25 transition-all duration-300 group">
                  <img 
                    src={heroCards[4].image} 
                    alt={heroCards[4].title[language]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 bg-luxury-navy/95 text-white text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-lg border border-white/10 uppercase select-none z-20">
                    {language === 'ar' ? heroCards[4].title.ar : heroCards[4].title.fr}
                  </div>
                </div>
              </div>

              {/* MOBILE VIEW: Horizontal scrollable snap-carousel (hidden on desktop) */}
              <div className="lg:hidden w-full flex flex-col gap-4">
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 scrollbar-none pb-4 px-4 w-full">
                  {heroCards.map((card, idx) => (
                    <div 
                      key={card.id}
                      className="snap-center shrink-0 w-[280px] aspect-[4/3] rounded-[20px] overflow-hidden relative shadow-[0_8px_24px_rgba(0,0,0,0.08)] border border-navy/5 bg-slate-100"
                    >
                      <img 
                        src={card.image} 
                        alt={card.title[language]} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-3 left-3 bg-luxury-navy/95 text-white text-[9px] font-bold tracking-widest px-3 py-1 rounded-md border border-white/10 uppercase select-none z-20">
                        {language === 'ar' ? card.title.ar : card.title.fr}
                      </div>
                      
                      {/* Floating Indicator for touch friendliness */}
                      <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded text-[8px] font-bold text-luxury-navy tracking-wider uppercase">
                        {idx + 1} / 5
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Horizontal Swipe Indicator Dots */}
                <div className="flex justify-center gap-1.5 mt-1">
                  {heroCards.map((_, idx) => (
                    <div 
                      key={idx} 
                      className="w-1.5 h-1.5 rounded-full bg-luxury-navy/20"
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Modern Upstudy-style bottom wave curve flowing into trust-section */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px]" style={{ transform: 'rotate(180deg)' }}>
            <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V30.39C1122.84,65.34,1059,109,985.66,92.83Z" fill="#FFFFFF"></path>
          </svg>
        </div>
      </section>

      {/* 2. TRUST AND BENEFITS GRID (State Accreditation Details) */}
      <section id="trust-section" className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-[10px] bg-navy/5 text-navy font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              {isRtl ? 'الضمانات الأكاديمية والمهنية لك' : 'CADRE ACCRÉDITÉ & CONFIANCE UNIQUE'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-2">
              {isRtl ? 'خمسة ضمانات لأمان ومصداقية ملفك الدراسي' : 'Cinq garanties de confiance académique'}
            </h2>
          </div>

          <div id="trust-cards-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {trustBadges.map((badge) => (
              <div 
                key={badge.id} 
                id={badge.id}
                className="bg-slate-50 hover:bg-white hover:shadow-xl hover:scale-[1.02] p-5 rounded-xl border border-slate-100 text-center transition-all duration-300"
              >
                <div className="w-10 h-10 bg-navy/5 rounded-full flex items-center justify-center mx-auto text-gold mb-3">
                  {badge.iconName === 'Award' && <Award className="w-5 h-5" />}
                  {badge.iconName === 'FileCheck' && <ShieldCheck className="w-5 h-5" />}
                  {badge.iconName === 'Briefcase' && <Briefcase className="w-5 h-5" />}
                  {badge.iconName === 'Users' && <Star className="w-5 h-5" />}
                  {badge.iconName === 'GraduationCap' && <GraduationCap className="w-5 h-5" />}
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-navy font-sans tracking-tight leading-tight">
                  {badge.title[language]}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-2 leading-relaxed">
                  {badge.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upstudy-style Top Categories Section */}
      <section id="top-categories" className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[10px] bg-navy/5 text-navy font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              {isRtl ? 'تصفح التخصصات حسب المجالات' : 'EXPLORE BY SECTOR'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-navy mt-2">
              {isRtl ? 'أبرز مجالات وتخصصات التدريب' : 'Nos '}
              <span className="highlight-drawn text-navy">{isRtl ? 'الدراسية' : 'Top Categories'}</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
            <div className="bg-pastel-purple py-4 px-2.5 sm:py-6 sm:px-5 rounded-2xl text-center flex flex-col items-center gap-2 sm:gap-3 hover:scale-105 transition-transform duration-300 cursor-pointer shadow-sm">
              <span className="text-2xl sm:text-3xl">🍳</span>
              <h3 className="font-bold text-[10px] xs:text-xs sm:text-xs font-sans tracking-tight">{isRtl ? 'Arts Culinaires' : 'Arts Culinaires'}</h3>
            </div>
            <div className="bg-pastel-orange py-4 px-2.5 sm:py-6 sm:px-5 rounded-2xl text-center flex flex-col items-center gap-2 sm:gap-3 hover:scale-105 transition-transform duration-300 cursor-pointer shadow-sm">
              <span className="text-2xl sm:text-3xl">🍰</span>
              <h3 className="font-bold text-[10px] xs:text-xs sm:text-xs font-sans tracking-tight">{isRtl ? 'Haute Pâtisserie' : 'Haute Pâtisserie'}</h3>
            </div>
            <div className="bg-pastel-blue py-4 px-2.5 sm:py-6 sm:px-5 rounded-2xl text-center flex flex-col items-center gap-2 sm:gap-3 hover:scale-105 transition-transform duration-300 cursor-pointer shadow-sm">
              <span className="text-2xl sm:text-3xl">🏨</span>
              <h3 className="font-bold text-[10px] xs:text-xs sm:text-xs font-sans tracking-tight">{isRtl ? 'Réception Hôtelière' : 'Réception Hôtelière'}</h3>
            </div>
            <div className="bg-pastel-pink py-4 px-2.5 sm:py-6 sm:px-5 rounded-2xl text-center flex flex-col items-center gap-2 sm:gap-3 hover:scale-105 transition-transform duration-300 cursor-pointer shadow-sm">
              <span className="text-2xl sm:text-3xl">🍕</span>
              <h3 className="font-bold text-[10px] xs:text-xs sm:text-xs font-sans tracking-tight">{isRtl ? 'Pizzaiolo & Fast-Food' : 'Pizzaiolo & Fast-Food'}</h3>
            </div>
            <div className="bg-pastel-teal py-4 px-2.5 sm:py-6 sm:px-5 rounded-2xl text-center flex flex-col items-center gap-2 sm:gap-3 hover:scale-105 transition-transform duration-300 cursor-pointer shadow-sm">
              <span className="text-2xl sm:text-3xl">🛡️</span>
              <h3 className="font-bold text-[10px] xs:text-xs sm:text-xs font-sans tracking-tight">{isRtl ? 'Hygiène & HSE' : 'Hygiène & HSE'}</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC SPECIALITY SELECTOR - Places Left Ticker */}
      <section id="featured-formations" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4">
            <div className="text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
                {isRtl ? 'برامج التكوين المفتوحة للموسم الحالي' : 'PROGRAMMES ACADÉMIQUES DISPONIBLES'}
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-navy mt-1">
                {isRtl ? (
                  <>
                    تخصصات <span className="highlight-drawn text-navy">التكوين المميزة</span>
                  </>
                ) : (
                  <>
                    Découvrez nos <span className="highlight-drawn text-navy">formations phares</span>
                  </>
                )}
              </h2>
            </div>
            
            <button
              onClick={() => {
                setCurrentScreen('formations');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy hover:text-gold transition-colors group"
            >
              <span>{isRtl ? 'استعراض كل ورشات العمل والدورات' : 'Voir toutes les formations'}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform animate-pulse" /> : <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform animate-pulse" />}
            </button>
          </div>

          <div id="featured-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((form, idx) => {
              // Simulated scarcity countdown seats ticker (creating academic urgency)
              const seatsLeft = [3, 5, 2, 4][idx % 4];
              const teacherInfo = {
                name: idx % 2 === 0 ? 'Chef Merzak Amri' : 'Chef Amel Mansouri',
                avatar: idx % 2 === 0 
                  ? 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=150' 
                  : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
              };
              
              return (
                <div 
                  key={form.id} 
                  id={`card-${form.id}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-200/50 flex flex-col h-full group transition-all duration-350 premium-card"
                >
                  {/* Image banner with overlays */}
                  <div className="relative h-52 overflow-hidden bg-slate-100">
                    <img 
                      src={form.image} 
                      alt={form.title[language]} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Category tag */}
                    <div className="absolute top-4 left-4 bg-gold text-white text-[9.5px] font-extrabold uppercase tracking-widest py-1 px-3 rounded-full shadow-sm">
                      {form.category === 'diplomante' ? (isRtl ? 'دبلوم CAP معتمد' : 'DIPLÔMANTE CAP') : (isRtl ? 'تكوين تأهيلي سريع' : 'QUALIFIANTE')}
                    </div>

                    {/* Floating top-right heart bookmark button */}
                    <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-rose-550 shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer border border-slate-100">
                      <Heart className="w-4 h-4 fill-current text-rose-500" />
                    </button>

                    {/* Places Left Urgency Ticker Badge */}
                    <div className="absolute bottom-4 left-4 bg-rose-600 text-white text-[9px] font-extrabold uppercase tracking-wider py-1 px-3 rounded-lg shadow-md animate-pulse">
                      {isRtl ? `متبقي ${seatsLeft} أماكن فقط` : `Plus que ${seatsLeft} places !`}
                    </div>
                  </div>

                  {/* Body Content details */}
                  <div className="p-5 flex-grow flex flex-col gap-3 justify-between">
                    <div className="space-y-2">
                      {/* Teacher Overlay info line */}
                      <div className="flex items-center gap-2 mb-1">
                        <img src={teacherInfo.avatar} className="w-6 h-6 rounded-full object-cover border border-gold/15" alt="" />
                        <span className="text-[10px] font-semibold text-slate-500">{teacherInfo.name}</span>
                      </div>

                      <h3 className="text-base font-bold font-serif text-navy line-clamp-1 leading-snug group-hover:text-gold transition-colors">
                        {form.title[language]}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {form.description[language]}
                      </p>
                    </div>

                    {/* Metadata lines with elegant yellow icons */}
                    <div className="border-t border-slate-100 pt-3 mt-1 text-[10.5px] flex items-center justify-between text-slate-500 font-medium">
                      <span className="flex items-center gap-1">
                        <GraduationCap className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span>{form.duration[language]}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span className="truncate max-w-[120px]">{form.certification[language]}</span>
                      </span>
                    </div>

                    {/* Bottom Price + Details view actions row */}
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-1">
                      <span className="text-sm font-extrabold text-navy font-mono">
                        {form.price ? `${form.price.toLocaleString()} DA` : (isRtl ? 'السعر عند الطلب' : 'Tarif sur demande')}
                      </span>
                      
                      <button
                        onClick={() => handleSelectFormation(form.id)}
                        className="flex items-center gap-1 text-[11px] font-bold text-gold hover:text-gold-hover transition-colors uppercase tracking-wider cursor-pointer"
                      >
                        <span>{isRtl ? 'عرض البرنامج' : 'Voir Détails'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CAREER FINDER WIDGET ("Trouve ta Vocation" Academic Compass) */}
      <section id="orientation-quiz" className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-ivy bg-gradient-to-br from-navy to-emerald-950 text-white rounded-2xl shadow-xl overflow-hidden p-6 sm:p-12 text-center relative">
            <div className="absolute right-0 top-0 overflow-hidden opacity-10 pointer-events-none">
              <GraduationCap className="w-80 h-80 -mr-20 -mt-20 text-white" />
            </div>

            {/* Step 0: Start Screen */}
            {quizStep === 0 && (
              <div className="flex flex-col items-center gap-4 relative z-10 animate-fade-in text-xs max-w-xl mx-auto">
                <div className="p-3 bg-gold/10 text-gold rounded-full w-fit mb-1 border border-gold/25">
                  <HelpCircle className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-gold">{isRtl ? 'مساعد التوجيه الدراسي لعام 2025' : 'ACCCOMPAGNEMENT ACADÉMIQUE'}</span>
                <h3 className="text-2xl sm:text-3.5xl font-serif font-bold tracking-wide">
                  {isRtl ? 'ابحث عن تخصصك المثالي في دقيقة واحدة' : 'Trouvez votre Vocation Professionnelle'}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans mt-1">
                  {isRtl 
                    ? 'هل تحتار في التوجيه بين الطبخ الراقي، صناعة الحلويات، الفندقة أو التسيير؟ أجب عن 3 أسئلة سريعة لنحدد لك الدورة المتوافقة تماماً مع أهدافك ورغبات مستقبلك.'
                    : 'Vous hésitez entre la gastronomie, la haute pâtisserie, la réception ou la spécialisation HSE ? Répondez à 3 questions rapides pour trouver la formation idéale.'}
                </p>
                <button
                  type="button"
                  onClick={() => setQuizStep(1)}
                  className="mt-4 px-8 py-3.5 bg-gold hover:bg-gold-hover text-navy font-bold tracking-widest uppercase rounded-xl transition-all cursor-pointer shadow-md"
                >
                  {isRtl ? 'ابدأ الاستبيان والتحليل الفوري' : 'Commencer le Quiz d’orientation'}
                </button>
              </div>
            )}

            {/* Step 1: Question 1 */}
            {quizStep === 1 && (
              <div className="flex flex-col gap-6 relative z-10 animate-fade-in text-xs max-w-lg mx-auto">
                <span className="text-gold font-bold uppercase tracking-widest">Question 1 / 3</span>
                <h4 className="text-xl sm:text-2xl font-serif font-bold">
                  {isRtl ? 'ما هو المجال أو الحرفة الأكثر شغفاً واهتماماً لقلبك؟' : 'Quel est votre principal centre d’intérêt culinaire ou de service ?'}
                </h4>
                
                <div className="grid grid-cols-1 gap-3 text-left">
                  <button
                    onClick={() => {
                      setQuizScore(prev => ({ ...prev, interest: 'cuisine' }));
                      setQuizStep(2);
                    }}
                    className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/20 hover:border-gold text-white font-medium transition-all text-xs cursor-pointer flex items-center gap-3.5"
                  >
                    <span className="text-lg">🍳</span>
                    <span>{isRtl ? 'فنون المطبخ، إعداد الأطباق الساخنة والباردة والصلصات' : 'Cuisine & Gastronomie (Élaboration de menus chauds et froids)'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setQuizScore(prev => ({ ...prev, interest: 'patisserie' }));
                      setQuizStep(2);
                    }}
                    className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/20 hover:border-gold text-white font-medium transition-all text-xs cursor-pointer flex items-center gap-3.5"
                  >
                    <span className="text-lg">🍰</span>
                    <span>{isRtl ? 'فرن الحلويات، المخبوزات الفرنسية، وتزيين الكيك والشوكولاتة' : 'Pâtisserie Prestige & Viennoiserie (Décor, art sucré)'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setQuizScore(prev => ({ ...prev, interest: 'reception' }));
                      setQuizStep(2);
                    }}
                    className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/20 hover:border-gold text-white font-medium transition-all text-xs cursor-pointer flex items-center gap-3.5"
                  >
                    <span className="text-lg">🏨</span>
                    <span>{isRtl ? 'اللباقة، مكاتب الاستقبال الفندقي، السرفيس والترحاب بالنزلاء' : 'Hôtellerie & Réception de Prestige (Service client, accueil)'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Question 2 */}
            {quizStep === 2 && (
              <div className="flex flex-col gap-6 relative z-10 animate-fade-in text-xs max-w-lg mx-auto">
                <span className="text-gold font-bold uppercase tracking-widest">Question 2 / 3</span>
                <h4 className="text-xl sm:text-2xl font-serif font-bold">
                  {isRtl ? 'ما هو ريتم التكوين والمستوى الدراسي الذي ترتاح له؟' : 'Indiquez votre niveau d’étude ou le rythme de formation désiré :'}
                </h4>
                
                <div className="grid grid-cols-1 gap-3 text-left">
                  <button
                    onClick={() => {
                      setQuizScore(prev => ({ ...prev, rythm: 'diplomante' }));
                      setQuizStep(3);
                    }}
                    className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/20 hover:border-gold text-white font-medium transition-all text-xs cursor-pointer flex items-center gap-3"
                  >
                    <span className="text-lg">🎓</span>
                    <span>{isRtl ? 'شهادة دولة أكاديمية طويلة الأمد لغرض التوظيف والمصداقية (CAP)' : 'Cycle diplômant officiel d’État (Certificat d’Aptitude Professionnelle)'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setQuizScore(prev => ({ ...prev, rythm: 'qualifiante' }));
                      setQuizStep(3);
                    }}
                    className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/20 hover:border-gold text-white font-medium transition-all text-xs cursor-pointer flex items-center gap-3"
                  >
                    <span className="text-lg">⚡</span>
                    <span>{isRtl ? 'تكوين فوري سريع ومكثف لفتح مشروعي الخاص في أسرع وقت' : 'Formation qualifiante rapide (Atelier de perfectionnement)'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Question 3 */}
            {quizStep === 3 && (
              <div className="flex flex-col gap-6 relative z-10 animate-fade-in text-xs max-w-lg mx-auto">
                <span className="text-gold font-bold uppercase tracking-widest">Question 3 / 3</span>
                <h4 className="text-xl sm:text-2xl font-serif font-bold">
                  {isRtl ? 'ما هو هدفك المهني أو الحلم النهائي الذي تطمح لتحقيقه؟' : 'Quel est votre but professionnel central à moyen terme ?'}
                </h4>
                
                <div className="grid grid-cols-1 gap-3 text-left">
                  <button
                    onClick={() => {
                      setQuizScore(prev => ({ ...prev, goal: 'prestige' }));
                      setQuizStep(4);
                    }}
                    className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/20 hover:border-gold text-white font-medium transition-all text-xs cursor-pointer flex items-center gap-3"
                  >
                    <span className="text-lg">💼</span>
                    <span>{isRtl ? 'الحصول على وظيفة مرموقة بفندق فخم أو مطعم راق بمساعدة المدرسة' : 'Intégrer les brigades d’un grand hôtel ou restaurant partenaire'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setQuizScore(prev => ({ ...prev, goal: 'business' }));
                      setQuizStep(4);
                    }}
                    className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/20 hover:border-gold text-white font-medium transition-all text-xs cursor-pointer flex items-center gap-3"
                  >
                    <span className="text-lg">🚀</span>
                    <span>{isRtl ? 'تأسيس مخبز، مطعم، بيتزا، أو مشروع خدمات طهي خاص بي' : 'Créer mon propre établissement de restauration authentique'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Personalized Recommendation */}
            {quizStep === 4 && recommendedFormation && (
              <div className="flex flex-col items-center gap-5 relative z-10 animate-fade-in text-xs max-w-xl mx-auto py-2">
                <div className="p-3 bg-gold/15 text-gold rounded-full w-fit border border-gold/40 animate-bounce">
                  <GraduationCap className="w-8 h-8" />
                </div>
                
                <span className="text-[10px] tracking-widest font-bold uppercase text-gold">
                  {isRtl ? 'التوصية الأكاديمية المخصصة لك:' : 'VOTRE RECOMMANDATION ACADÉMIQUE'}
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white border-b border-white/15 pb-2">
                  {recommendedFormation.title[language]}
                </h3>

                <p className="text-xs sm:text-sm text-slate-100 max-w-md leading-relaxed mt-1 font-sans">
                  {isRtl
                    ? `بناءً على تفضيلاتك وشغفك، يقدم لك شات التوجيه المهني هذا البرنامج المعتمد رسمياً بشهادة معترف بها. يضمن لك تدريباً تطبيقياً وخبرة عملية لا مثيل لها تساعدك على تحقيق كل أهدافك.`
                    : `Au vu de vos réponses, notre équipe vous suggère d'opter pour ce cursus. Cette formation certifiante vous dote de l'excellence technique requise pour réussir.`}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full justify-center">
                  <button
                    type="button"
                    onClick={() => handleSelectFormation(recommendedFormation.id)}
                    className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/25 rounded-xl font-bold uppercase tracking-wide cursor-pointer text-xs"
                  >
                    {isRtl ? 'اطلع على تفاصيل وخطة الدرس' : 'Fiche formation détaillée'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentScreen('admission');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-6 py-3 bg-gold hover:bg-gold-hover text-navy rounded-xl font-bold uppercase tracking-wide cursor-pointer text-xs shadow-md shadow-gold/20"
                  >
                    {isRtl ? 'احجز مكانك في هذا التخصص فوراً' : 'S’inscrire directement'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setQuizStep(0);
                    setQuizScore({ interest: '', rythm: '', goal: '' });
                  }}
                  className="mt-4 text-white/50 text-[10px] hover:text-white uppercase tracking-wider underline cursor-pointer"
                >
                  {isRtl ? 'إعادة تشغيل مساعد التوجيه' : 'Recommencer l’orientation'}
                </button>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE ILIADE SECTION */}
      <section id="why-iliade-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold">
              {isRtl ? 'جودة التدريس والمميزات الأكاديمية' : 'NOTRE PROMESSE PÉDAGOGIQUE'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-navy mt-1">
              {isRtl ? 'لماذا يختار أذكياء الفندقة مدرسة إيلياد؟' : 'Pourquoi choisir École ILIADE'}
            </h2>
            <p className="text-sm sm:text-base text-slate font-sans mt-3">
              {isRtl 
                ? 'نحن ندمج بين الترسانة التطبيقية والبرامج المعتمدة من الدولة لتزويدك بكفاءة عملية فورية تلبي متطلبات التوظيف الحقيقية.'
                : 'La structure et le contenu éducatif de nos spécialités hôtelières et culinaires sont calibrés pour garantir l’accès à l’emploi immédiat.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <span className="text-3xl font-serif font-bold text-gold">01</span>
              <h3 className="text-base font-bold font-serif text-navy mt-2">{isRtl ? 'تكوين تطبيقي 100%' : 'Apprentissage direct'}</h3>
              <p className="text-xs text-slate mt-2 leading-relaxed">
                {isRtl 
                  ? 'يتلقى الطلاب أكثر من 85% من إجمالي دراستهم ممارسة ومعاينة يدوية ملموسة، دون تضييع الوقت في الكراسات والنظريات.'
                  : 'Ateliers complets et mises en situation réelles guidées par des professionnels étoilés.'}
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <span className="text-3xl font-serif font-bold text-gold">02</span>
              <h3 className="text-base font-bold font-serif text-navy mt-2">{isRtl ? 'شهادات دولة معتمدة' : 'Diplômes reconnus d’État'}</h3>
              <p className="text-xs text-slate mt-2 leading-relaxed">
                {isRtl 
                  ? 'جميع مخرجاتنا التعليمية تمنح شهادات كفاءة مهنية (CAP / CQP) مرخصة وموثقة رسمياً من طرف وزارة التكوين المهني.'
                  : 'Des diplômes et certificats d’État algérien autorisant l’ouverture de projets de commerce.'}
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <span className="text-3xl font-serif font-bold text-gold">03</span>
              <h3 className="text-base font-bold font-serif text-navy mt-2">{isRtl ? 'أساتذة من النخبة الفندقية' : 'Chefs et hôtes renommés'}</h3>
              <p className="text-xs text-slate mt-2 leading-relaxed">
                {isRtl 
                  ? 'يتسابق لنقل الخبرة إليكم مدراء صالات طعام دوليون وشيفات حلويات حائزون جوائز وطنية في الجزائر.'
                  : 'Des tuteurs aguerris et passionnés de la haute cuisine transmettant les secrets du secteur.'}
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <span className="text-3xl font-serif font-bold text-gold">04</span>
              <h3 className="text-base font-bold font-serif text-navy mt-2">{isRtl ? 'توظيف سريع ومباشر' : 'Placement de carrière'}</h3>
              <p className="text-xs text-slate mt-2 leading-relaxed">
                {isRtl 
                  ? 'شراكتنا الوثيقة مع فنادق خمس نجوم في جزائر وبجاية تضمن لطلابنا تربصات موثقة ومقابلات عمل في نهاية المنهج.'
                  : 'Un service d’assistance au stage et aux opportunités de travail s’ouvre à chaque lauréat.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. REALISTIC STUDENT TESTIMONIALS */}
      <section id="testimonials-section" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-gold">
              {isRtl ? 'آراء طلابنا وخريجينا الناجحين' : 'TÉMOIGNAGES DE NOS ÉLÈVES'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-navy mt-1">
              {isRtl ? 'قصص نجاح من قلب مدرسة إيلياد' : 'Des carrières lancées avec brio'}
            </h2>
          </div>

          <div id="testimonials-cards-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div 
                key={test.id} 
                id={`test-card-${test.id}`}
                className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-lg transition-all duration-300"
              >
                <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                  "{test.text[language]}"
                </p>

                <div className="flex items-center gap-3.5 border-t border-slate-100 pt-5 mt-6">
                  <img 
                    src={test.avatar} 
                    alt={test.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-gold/10 shrink-0"
                  />
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-navy font-sans mb-0.5">
                      {test.name}
                    </h3>
                    <p className="text-[10px] uppercase font-semibold tracking-wide text-gold">
                      {test.role[language]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HIGH CONFLICT ACTION HERO FOOTER BANNER */}
      <section id="homepage-cta-banner" className="py-16 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 mix-blend-color-burn z-0"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col gap-5 items-center">
          
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white max-w-2xl tracking-wide leading-snug">
            {isRtl 
              ? 'احجز مقعدك اليوم في الدفعة الدراسية الأولى لعام 2025/2026' 
              : 'Rejoignez-nous et lancez votre propre école de saveurs'}
          </h2>
          
          <p className="text-xs sm:text-sm text-white/70 max-w-xl">
            {isRtl 
              ? 'مدرسة إيلياد معتمدة مرخصة من طرف الدولة. الرسوم الدراسية تشمل أدوات الطهي والمستلزمات والمواد الأولية الكاملة خلال حصص الممارسة اليدوية.' 
              : 'Les admissions se font sur étude de dossier. Nos conseillers d’études sont disponibles pour vous guider au Campus de Béjaïa.'}
          </p>

          <button
            id="cta-banner-admission-btn"
            onClick={() => {
              setCurrentScreen('admission');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-2 py-3.5 px-8 bg-gold hover:bg-gold-hover text-navy font-bold tracking-wider uppercase transition-all duration-300 rounded-xl shadow-lg shadow-gold/20 text-xs sm:text-sm cursor-pointer"
          >
            {isRtl ? 'تحميل ملف واستكمال التسجيل الفوري' : 'Prendre Rendez-vous / Inscription'}
          </button>
        </div>
      </section>

    </div>
  );
}
