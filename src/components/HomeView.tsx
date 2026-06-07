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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
              
              {/* State-approved Badge + Accreditation */}
              <motion.div variants={itemVariants} className="flex flex-wrap gap-2.5 justify-center lg:justify-start">
                <div 
                  id="hero-approved-badge" 
                  className="flex items-center gap-2 bg-[#EAF7F5] text-[#00A88F] border border-[#00A88F]/25 py-1.5 px-4 rounded-full w-fit text-xs font-semibold tracking-wider shadow-sm animate-fade-in"
                >
                  <span className="text-amber-500 font-bold animate-pulse">⚡</span>
                  <span>
                    {isRtl ? 'مدرسة مرخصة ومعتمدة من طرف الدولة الجزائرية' : 'École Agréée par l’État n° 2139'}
                  </span>
                </div>

                <div 
                  className="flex items-center gap-1.5 bg-[#FFF9EB] text-amber-600 border border-amber-500/25 py-1.5 px-3.5 rounded-full w-fit text-[11px] font-bold uppercase tracking-wider shadow-sm animate-fade-in"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                  <span>
                    {isRtl ? 'الدفع بالتقسيط متاح' : 'Paiement par tranches autorisé'}
                  </span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1 
                variants={itemVariants}
                id="hero-headline" 
                className="text-3xl sm:text-5xl md:text-[54px] leading-tight font-serif font-bold text-navy tracking-tight"
              >
                {isRtl ? (
                  <>
                    ابنِ مستقبلك المميز في <span className="highlight-drawn text-navy">فنون الطهي</span> المرموقة، الحلويات، والفندقة.
                  </>
                ) : (
                  <>
                    Bâtissez votre carrière d’exception dans la <span className="highlight-drawn text-navy">gastronomie</span> et l’hôtellerie.
                  </>
                )}
              </motion.h1>

              {/* Subheadline */}
              <motion.p 
                variants={itemVariants}
                id="hero-subheadline" 
                className="text-sm sm:text-base md:text-lg text-slate leading-relaxed font-sans max-w-2xl mx-auto lg:mx-0"
              >
                {isRtl 
                  ? 'مدرسة إيلياد (بجاية) تقدم لك شهادات دولة موثقة وتكوينات تطبيقية 100% داخل ورشات عمل وقاعات تدريب فندقية مجهزة بأعلى المعايير.'
                  : 'École ILIADE est un institut de formation agréé par l’État à Béjaïa, spécialisé dans les carrières de la cuisine, de la pâtisserie de prestige et du management hôtelier.'}
              </motion.p>

              {/* Quick Contacts Header Panel */}
              <motion.div 
                variants={itemVariants}
                className="flex items-center justify-center lg:justify-start gap-4 p-3 bg-white/80 backdrop-blur-md rounded-xl border border-slate-200/40 w-fit mx-auto lg:mx-0 text-xs font-semibold text-navy shadow-sm animate-fade-in"
              >
                <span className="flex items-center gap-1.5 text-[#00A88F] font-bold font-mono">
                  <Phone className="w-4 h-4 text-navy shrink-0" />
                  <span>0542 890703</span>
                </span>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1.5 font-mono">0697 648980</span>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1.5 text-slate-500 font-normal">{isRtl ? 'بجاية، الجزائر' : 'Edimco, Béjaïa'}</span>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div 
                variants={itemVariants}
                id="hero-ctas" 
                className="flex flex-col items-center lg:items-start gap-4 mt-2"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  id="hero-primary-cta"
                  onClick={() => {
                    setCurrentScreen('admission');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto py-4 px-10 bg-[#00A88F] hover:bg-[#00947e] text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-full shadow-lg cursor-pointer"
                >
                  {isRtl ? 'إنضم إلينا الآن — الموسم الجديد' : 'S’inscrire pour 2025/2026'}
                </motion.button>
                
                <button
                  id="hero-secondary-cta-text"
                  onClick={() => {
                    setCurrentScreen('formations');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs sm:text-sm font-medium transition-all duration-300 mt-2 hover:underline cursor-pointer flex items-center gap-1 group text-center lg:text-left"
                >
                  {isRtl ? (
                    <span>
                      <span className="text-[#00A88F] font-bold">اكتشف كل التخصصات</span>
                      <span className="text-slate-500">، من أجل مستقبل مهني باهر.</span>
                    </span>
                  ) : (
                    <span>
                      <span className="text-[#00A88F] font-bold">Découvrir nos formations</span>
                      <span className="text-slate-500">, pour un avenir professionnel brillant.</span>
                    </span>
                  )}
                  {isRtl ? (
                    <ArrowLeft className="w-3.5 h-3.5 inline text-[#00A88F] group-hover:-translate-x-1 transition-transform" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 inline text-[#00A88F] group-hover:translate-x-1 transition-transform" />
                  )}
                </button>
              </motion.div>

              {/* Real Academic Metrics banner */}
              <motion.div 
                variants={itemVariants}
                className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 text-left mt-4"
              >
                <div>
                  <p className="text-2xl md:text-3xl font-bold font-serif text-navy">100%</p>
                  <p className="text-xs text-slate font-medium">{isRtl ? 'دروس تطبيقية بالكامل' : 'Pratique & Ateliers'}</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold font-serif text-[#00A88F]">2,000 DA</p>
                  <p className="text-xs text-slate font-medium">{isRtl ? 'حقوق التسجيل المعتمدة' : 'Frais de dossier'}</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold font-serif text-navy">+1,200</p>
                  <p className="text-xs text-slate font-medium">{isRtl ? 'طالب مؤهل ناجح' : 'Chefs et hôtes diplômés'}</p>
                </div>
              </motion.div>

            </div>

            {/* Right Side: Visual student + circles layout */}
            <div className="lg:col-span-5 relative mt-12 lg:mt-0 flex justify-center items-center">
              
              {/* Upstudy-style abstract orange/yellow striped circles and vector shapes behind image framer */}
              {/* Yellow/Orange striped circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] sm:w-[95%] sm:h-[95%] pointer-events-none z-0">
                <svg viewBox="0 0 100 100" className="w-full h-full opacity-60 animate-pulse">
                  <defs>
                    <pattern id="diagonal-stripes" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                      <line x1="0" y1="0" x2="0" y2="10" stroke="#FFBC42" strokeWidth="2.5" />
                    </pattern>
                    <mask id="circle-mask">
                      <circle cx="50" cy="50" r="45" fill="white" />
                    </mask>
                  </defs>
                  <circle cx="50" cy="50" r="45" fill="#FFF8EE" />
                  <circle cx="50" cy="50" r="40" fill="url(#diagonal-stripes)" mask="url(#circle-mask)" />
                </svg>
              </div>

              {/* Dotted border circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[98%] h-[98%] pointer-events-none z-0">
                <div className="w-full h-full rounded-full border-4 border-dashed border-teal-500/10 animate-spin-slow" />
              </div>

              {/* Decorative accent background blobs */}
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl z-0" />
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl z-0" />

              {/* Solid cream background base wrapper */}
              <div className="relative z-10 w-full max-w-[420px] mx-auto overflow-visible">
                <img 
                  src="https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&q=80&w=800" 
                  alt="École ILIADE Hospitality and Gastronomy student" 
                  className="w-full h-auto object-contain relative z-10 drop-shadow-xl"
                />

                {/* Overlapping student card in the middle-left of the image */}
                <motion.div
                  variants={floatAnimation(0.2)}
                  animate="animate"
                  className="absolute bottom-6 left-2 sm:-left-12 z-20 bg-white p-3.5 sm:p-6 rounded-3xl shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] border border-slate-100 flex flex-col items-center justify-center text-center select-none w-[160px] sm:w-56 animate-fade-in"
                >
                  {/* Avatars */}
                  <div className="flex -space-x-2.5 sm:-space-x-3 mb-3 sm:mb-4">
                    <img className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Student" />
                    <img className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" alt="Student" />
                    <img className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150" alt="Student" />
                    <img className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150" alt="Student" />
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white bg-[#FD6B52] text-white text-[8px] sm:text-[9px] font-bold flex items-center justify-center shadow-sm">
                      2K+
                    </div>
                  </div>

                  <p className="text-lg sm:text-2xl font-bold font-sans text-navy tracking-tight">
                    {isRtl ? '+١,٢٠٠' : '+1,200'}
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-0.5 sm:mt-1">
                    {isRtl ? 'خريج مدمج مهنياً' : 'Lauréats Placées'}
                  </p>
                </motion.div>

                {/* Circular Golden State Certification stamp (Floating, Top-Right) */}
                <motion.div
                  variants={floatAnimation(0.6)}
                  animate="animate"
                  className="absolute top-4 right-2 sm:right-4 z-20 bg-white/95 backdrop-blur-md rounded-full shadow-lg border border-amber-300 p-3 w-16 h-16 sm:w-20 sm:h-20 flex flex-col items-center justify-center text-center select-none"
                >
                  <span className="text-[6.5px] sm:text-[7.5px] font-bold text-navy uppercase tracking-widest">{isRtl ? 'إعتماد دولة' : 'Agréé'}</span>
                  <div className="w-6 sm:w-8 h-px bg-amber-400 my-0.5"></div>
                  <span className="text-[6.5px] sm:text-[7.5px] text-amber-800 font-semibold">{isRtl ? 'الأصلي' : 'N° 2139'}</span>
                </motion.div>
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
