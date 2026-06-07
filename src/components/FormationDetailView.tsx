import React from 'react';
import { ArrowLeft, CheckCircle2, Clock, Award, ShieldAlert, GraduationCap, Briefcase, MessageCircle, ArrowRight } from 'lucide-react';
import { Language, Formation, Screen } from '../types';

interface FormationDetailViewProps {
  language: Language;
  formation: Formation;
  onBack: () => void;
  setCurrentScreen: (screen: Screen) => void;
}

export default function FormationDetailView({
  language,
  formation,
  onBack,
  setCurrentScreen
}: FormationDetailViewProps) {
  const isRtl = language === 'ar';

  const phoneNumber = '213542890703'; // Real administrative WhatsApp mobile contact
  const message = isRtl 
    ? `مرحباً مدرسة إيلياد، أريد الاستفسار عن التسجيل في تكوين: ${formation.title.ar}.` 
    : `Bonjour École Iliade, je souhaite me renseigner sur la formation : ${formation.title.fr}.`;
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div id="formation-detail-container" className="pt-24 pb-16 md:pt-32 md:pb-24 animate-fade-in font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Return Button */}
        <button
          id="back-to-list-btn"
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy hover:text-gold-hover transition-colors mb-8 cursor-pointer group"
        >
          {isRtl ? (
            <>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <span>العودة لقائمة التكوينات</span>
            </>
          ) : (
            <>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Retour aux formations</span>
            </>
          )}
        </button>

        {/* 2-Column Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT CONTENT COLUMN: Details & Curriculum */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* Visual Header Banner */}
            <div className="relative rounded-2xl overflow-hidden h-[300px] md:h-[400px] shadow-lg border border-navy/5 bg-navy/5">
              <img 
                src={formation.image} 
                alt={formation.title[language]} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent"></div>
              
              <div className={`absolute bottom-6 left-6 right-6 text-white ${isRtl ? 'text-right' : 'text-left'}`}>
                <span className="bg-gold text-navy text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full inline-block mb-3 border border-white/10 shadow">
                  {formation.category === 'diplomante' ? (isRtl ? 'تخصص مكلل بشهادة كفاءة دولة' : 'Diplôme de l’État CAP') : (isRtl ? 'دورة تكوينية تأهيلية معتمدة' : 'Formation Qualifiante de l’État')}
                </span>
                <h1 className="text-2xl sm:text-4xl font-serif font-bold tracking-wide">
                  {formation.title[language]}
                </h1>
              </div>
            </div>

            {/* 1. Présentation Section */}
            <div id="section-presentation" className="bg-white p-6 sm:p-8 rounded-2xl border border-navy/5 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy mb-4 border-b border-navy/5 pb-2">
                {isRtl ? 'تقديم عام للتخصص' : 'Présentation'}
              </h2>
              <p className="text-xs sm:text-sm text-slate leading-relaxed font-sans">
                {formation.overview[language]}
              </p>
            </div>

            {/* 2. Objectifs checking */}
            <div id="section-objectives" className="bg-white p-6 sm:p-8 rounded-2xl border border-navy/5 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy mb-4 border-b border-navy/5 pb-2">
                {isRtl ? 'الأهداف التكوينية الكبرى' : 'Objectifs de la formation'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formation.objectives[language].map((obj, idx) => (
                  <div key={idx} className="flex gap-3 bg-ivory/50 py-3 px-4 rounded-xl border border-navy/5 hover:bg-ivory transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate leading-relaxed">
                      {obj}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Modules Programme list */}
            <div id="section-program-modules" className="bg-white p-6 sm:p-8 rounded-2xl border border-navy/5 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy mb-4 border-b border-navy/5 pb-2">
                {isRtl ? 'محتوى ومحاور البرنامج الدراسي' : 'Modules d’apprentissage'}
              </h2>
              <div className="flex flex-col gap-3">
                {formation.modules[language].map((mod, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-ivory p-3 rounded-xl border border-navy/5">
                    <span className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xs font-bold shrink-0">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-navy">
                      {mod}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Conditions d’accès */}
            <div id="section-conditions" className="bg-white p-6 sm:p-8 rounded-2xl border border-navy/5 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy mb-4 border-b border-navy/5 pb-2 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-gold" />
                <span>{isRtl ? 'شروط الالتحاق بالتكوين' : 'Conditions d’accès'}</span>
              </h2>
              <ul className="list-disc pl-5 pr-5 text-xs sm:text-sm text-slate space-y-2 leading-relaxed">
                {formation.requirements[language].map((req, idx) => (
                  <li key={idx}>
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. Débouchés professionnels */}
            <div id="section-outcomes" className="bg-white p-6 sm:p-8 rounded-2xl border border-navy/5 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy mb-4 border-b border-navy/5 pb-2">
                {isRtl ? 'الآفاق والوظائف الممكنة' : 'Débouchés professionnels'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {formation.opportunities[language].map((opp, idx) => (
                  <div key={idx} className="bg-ivory py-3 px-4 rounded-xl border border-navy/5 text-center flex flex-col gap-1.5 justify-center items-center hover:shadow-sm transition-all">
                    <Briefcase className="w-4 h-4 text-gold" />
                    <span className="text-xs font-bold text-navy">
                      {opp}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Sticky Info Box */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-6">
            
            <div className="bg-white rounded-2xl border border-navy/5 p-6 shadow-md flex flex-col gap-5">
              
              <h3 className="text-base font-serif font-bold text-navy border-b border-navy/5 pb-2 uppercase tracking-wider">
                {isRtl ? 'ملخص بطاقة التكوين' : 'Fiche de formation'}
              </h3>

              {/* Stat list */}
              <div className="flex flex-col gap-4 text-xs font-sans">
                
                {/* Duration */}
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gold/10 rounded-xl text-gold-hover shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate tracking-wide">{isRtl ? 'مدة الدراسة:' : 'DURÉE DE FORMATION'}</h4>
                    <p className="text-sm font-bold text-navy mt-0.5">{formation.duration[language]}</p>
                  </div>
                </div>

                {/* Certification */}
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gold/10 rounded-xl text-gold-hover shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate tracking-wide">{isRtl ? 'الشهادة الممنوحة:' : 'CERTIFICATION'}</h4>
                    <p className="text-sm font-bold text-navy mt-0.5">{formation.certification[language]}</p>
                  </div>
                </div>

                {/* State approval indicator */}
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-navy/5 rounded-xl text-navy shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate tracking-wide">{isRtl ? 'اعتماد الدولة:' : 'STATUT D’AGRÉMENT'}</h4>
                    <p className="text-sm font-bold text-navy mt-0.5">{isRtl ? 'مدرسة معتمدة من طرف الدولة' : 'Diplôme officiel d’État'}</p>
                  </div>
                </div>

              </div>

              {/* Action Trigger in Sidebar */}
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-navy/5">
                
                {/* 1. Register Button */}
                <button
                  id="sidebar-cta-register"
                  onClick={() => {
                    setCurrentScreen('admission');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-3.5 bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md cursor-pointer"
                >
                  {isRtl ? 'تسجيل إداري فوري — S’inscrire' : 'S’inscrire à cette formation'}
                </button>

                {/* 2. Direct WhatsApp Button */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  id="sidebar-whatsapp"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#25D366] hover:bg-[#20b855] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
                  style={{ direction: 'ltr' }} // standard layout of Whatsapp icon + text
                >
                  <MessageCircle className="w-4 h-4 animate-bounce" />
                  <span>{isRtl ? 'استفسار سريع عبر WhatsApp' : 'Discuter sur WhatsApp'}</span>
                </a>

              </div>

            </div>

            {/* Simulated promotion placeholder */}
            <div className="bg-navy text-white p-5 rounded-2xl shadow-sm text-center border border-white/5 relative overflow-hidden">
              <span className="absolute top-2 right-2 bg-gold text-navy text-[8px] font-bold py-0.5 px-2 rounded-full uppercase">NEW</span>
              <h4 className="text-xs font-serif font-bold text-gold">{isRtl ? 'تسهيلات الدفع مع إيلياد' : 'Échelonnement de paiement'}</h4>
              <p className="text-[10px] text-white/70 mt-1.5 leading-relaxed">
                {isRtl 
                  ? 'بإمكانك تجزئة مصاريف التسجيل الإداري طيلة مدة التربص بالدفع بالتقسيط المريح وبدون فائدة.' 
                  : 'Payez votre formation en plusieurs fois sans frais supplémentaires durant l’année administrative.'}
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Mobile-only Sticky CTA Bottom Bar */}
      <div 
        id="mobile-sticky-cta-bar"
        className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/50 py-3.5 pb-6 px-4 flex gap-3 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] md:hidden"
        style={{ direction: isRtl ? 'rtl' : 'ltr' }}
      >
        <button
          onClick={() => {
            setCurrentScreen('admission');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex-1 py-3 bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center cursor-pointer"
        >
          {isRtl ? 'تسجيل إداري فوري' : "S'inscrire"}
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 bg-[#25D366] hover:bg-[#20b855] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
          style={{ direction: 'ltr' }}
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>{isRtl ? 'واتساب' : 'WhatsApp'}</span>
        </a>
      </div>

      {/* Bottom spacer to prevent content overlap with sticky bar */}
      <div className="h-20 md:hidden" />

    </div>
  );
}
