import React, { useState } from 'react';
import { Search, GraduationCap, Award, Briefcase, Sparkles, Filter, ShieldCheck, Heart } from 'lucide-react';
import { Language, Formation } from '../types';

interface FormationsViewProps {
  language: Language;
  onSelectFormation: (id: string) => void;
  setCurrentScreen: (screen: any) => void;
  formations: Formation[];
}

export default function FormationsView({ language, onSelectFormation, setCurrentScreen, formations }: FormationsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const isRtl = language === 'ar';

  const categories = [
    { id: 'all', label: { fr: 'Toutes les formations', ar: 'كل التكوينات والدورات' } },
    { id: 'diplomante', label: { fr: 'Diplômantes', ar: 'شهادات دولة (CAP)' } },
    { id: 'qualifiante', label: { fr: 'Qualifiantes', ar: 'تأهيلية سريعة' } },
    { id: 'carte', label: { fr: 'À la Carte', ar: 'تكوينات اختيارية' } },
    { id: 'atelier', label: { fr: 'Ateliers & Cocktails', ar: 'ورشات عمل وحرف' } }
  ];

  // Filter formations based on current state & search query
  const filtered = formations.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesKeyword = searchQuery === '' || 
      item.title[language].toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description[language].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesKeyword;
  });

  return (
    <div id="formations-catalogue" className="pt-24 pb-16 md:pt-32 md:pb-24 animate-fade-in font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page title and subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
            {isRtl ? 'بوابة التسجيل والتعليم الإبداعي' : 'CATALOGUE DES ÉTUDES'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-navy mt-1">
            {isRtl ? 'باقة التكوينات والمسارات المهنية' : 'Nos Formations Professionnelles'}
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto my-3.5 rounded-full"></div>
          <p className="text-sm text-slate leading-relaxed">
            {isRtl 
              ? 'تصفح قائمة الدورات التأهيلية والتكوينات الكبرى المتاحة بموجب الموسم الجديد لمدرسة إيلياد وباشر باختيار طريقك الأمثل للميدان.'
              : 'Découvrez l’ensemble des formations professionnelles agréées par l’État proposées par École Iliade. Un enseignement centré sur l’autonomie culinaire et managériale.'}
          </p>
        </div>

        {/* Filter controls row */}
        <div id="filter-controls-row" className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-10 bg-white p-4 rounded-2xl border border-navy/5 shadow-sm">
          
          {/* Categories slide pill */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none scroll-smooth px-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`pill-filter-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`py-2 px-3 sm:px-4 rounded-xl text-[10px] xs:text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-navy text-white shadow-md'
                    : 'bg-ivory hover:bg-navy/5 text-navy border border-navy/5'
                }`}
              >
                {cat.label[language]}
              </button>
            ))}
          </div>

          {/* Search interface bar */}
          <div className="relative w-full lg:w-72">
            <input
              type="text"
              id="search-formations-field"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isRtl ? 'ابحث عن تخصص معين...' : 'Rechercher une formation...'}
              className="w-full bg-ivory border border-navy/10 hover:border-gold focus:border-gold py-2.5 pl-10 pr-4 rounded-xl text-xs outline-none focus:ring-1 focus:ring-gold transition-all text-navy"
            />
            <Search className="w-4 h-4 text-slate absolute left-3.5 top-3.5 pointer-events-none" />
          </div>

        </div>

        {/* Formations Grid */}
        {filtered.length > 0 ? (
          <div id="formations-grid-list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((form) => {
              const teacherInfo = {
                name: form.id === 'cap-cuisine-hoteliere' ? 'Chef Merzak Amri' : 'Chef Amel Mansouri',
                avatar: form.id === 'cap-cuisine-hoteliere' 
                  ? 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=150' 
                  : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
              };

              return (
                <div 
                  key={form.id} 
                  id={`full-card-${form.id}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-200/50 flex flex-col h-full group transition-all duration-300 premium-card"
                >
                  {/* Visual Header */}
                  <div className="relative h-52 overflow-hidden bg-navy/5">
                    <img 
                      src={form.image} 
                      alt={form.title[language]} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Category Pill Tag Overlay */}
                    <div className="absolute top-4 left-4 bg-gold text-white text-[9px] font-extrabold uppercase tracking-widest py-1 px-3 rounded-full shadow-md">
                      {form.category === 'diplomante' && (isRtl ? 'شهادة كفاءة دولة' : 'DIPLÔMANTE CAP')}
                      {form.category === 'qualifiante' && (isRtl ? 'تأهيل سريع' : 'QUALIFIANTE')}
                      {form.category === 'carte' && (isRtl ? 'تكوين اختياري' : 'À LA CARTE')}
                      {form.category === 'atelier' && (isRtl ? 'ورشة عمل فنية' : 'ATELIER D’ART')}
                    </div>

                    {/* Floating top-right heart bookmark button */}
                    <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-rose-550 shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer border border-slate-100">
                      <Heart className="w-4 h-4 fill-current text-rose-500" />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col gap-4 justify-between">
                    <div className="space-y-2">
                      {/* Teacher Overlay info line */}
                      <div className="flex items-center gap-2 mb-1">
                        <img src={teacherInfo.avatar} className="w-6 h-6 rounded-full object-cover border border-gold/15" alt="" />
                        <span className="text-[10px] font-semibold text-slate-500">{teacherInfo.name}</span>
                      </div>

                      <h2 className="text-base font-bold font-serif text-navy group-hover:text-gold transition-colors leading-snug">
                        {form.title[language]}
                      </h2>
                      
                      <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                        {form.description[language]}
                      </p>
                    </div>

                    {/* Program stats info */}
                    <div className="bg-ivory p-3.5 rounded-xl border border-navy/5 text-xs text-slate font-medium space-y-2 mt-auto">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500/70">{isRtl ? 'مدة الدراسة:' : 'Durée de formation:'}</span>
                        <span className="font-bold text-navy">{form.duration[language]}</span>
                      </div>
                      <div className="h-px bg-navy/5" />
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500/70">{isRtl ? 'الشهادة الممنوحة:' : 'Type de diplôme:'}</span>
                        <span className="font-bold text-gold max-w-[160px] text-right truncate" title={form.certification[language]}>
                          {form.certification[language]}
                        </span>
                      </div>
                    </div>

                    {/* Actions buttons row */}
                    <div className="flex gap-2.5 pt-2">
                      <button
                        onClick={() => onSelectFormation(form.id)}
                        className="flex-1 py-2 px-1 xs:py-2.5 text-center text-[10px] xs:text-xs font-bold text-navy hover:text-white border border-navy/20 hover:border-navy hover:bg-navy rounded-xl transition-all cursor-pointer truncate"
                      >
                        {isRtl ? 'محتوى البرنامج' : 'Consulter'}
                      </button>
                      
                      <button
                        onClick={() => {
                          setCurrentScreen('admission');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="flex-1 py-2 px-1 xs:py-2.5 text-center text-[10px] xs:text-xs font-bold text-white bg-gold hover:bg-gold-hover hover:scale-[1.02] active:scale-[0.98] rounded-xl shadow-md transition-all cursor-pointer truncate"
                      >
                        {isRtl ? 'سجل معنا' : "S'inscrire"}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-navy/5 p-12 text-center max-w-xl mx-auto my-12 shadow-sm">
            <GraduationCap className="w-12 h-12 text-slate/50 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-navy font-serif">
              {isRtl ? 'عذراً، لم نجد أي تخصص يطابق كلمات البحث' : 'Aucune formation trouvée'}
            </h3>
            <p className="text-xs text-slate mt-1.5 font-sans leading-relaxed">
              {isRtl 
                ? 'تأكد من كتابة الكلمة بشكل صحيح، أو حدد تصنيفاً آخر لمستلزمات البحث.' 
                : 'Essayez de reformuler vos mots clés ou changez de filtre pour découvrir nos cursus.'}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 py-2.5 px-6 bg-navy text-white text-xs font-bold rounded-xl transition-all"
            >
              {isRtl ? 'عرض كافة التكوينات' : 'Réinitialiser les filtres'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
