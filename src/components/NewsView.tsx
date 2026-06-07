import React, { useState } from 'react';
import { Calendar, ArrowRight, ArrowLeft, ArrowUpRight, GraduationCap, X, Star } from 'lucide-react';
import { Language, NewsItem, Screen } from '../types';
import { news } from '../data';

interface NewsViewProps {
  language: Language;
  setCurrentScreen: (screen: Screen) => void;
}

export default function NewsView({ language, setCurrentScreen }: NewsViewProps) {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const isRtl = language === 'ar';

  return (
    <div id="news-portal" className="pt-24 pb-16 md:pt-32 md:pb-24 animate-fade-in font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
            {isRtl ? 'الأحداث والأجندة السنوية للطلبة' : 'AGENDA & ACTUALITÉS'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-navy mt-1">
            {isRtl ? 'أخبار مدرسة إيلياد وجلساتها' : 'Actualités & Sessions'}
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto my-3.5 rounded-full"></div>
          <p className="text-xs sm:text-sm text-slate">
            {isRtl 
              ? 'تابع تفاصيل إطلاق الورشات الجديدة ومواعيد افتتاح الدفعات الكبرى وقصص نجاح خريجينا الأوائل.' 
              : 'Suivez les dernières nouveautés de l’école, le calendrier des sessions et la vie estudiantine.'}
          </p>
        </div>

        {/* News & Events Listing Items */}
        <div id="news-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <div 
              key={item.id} 
              id={`news-card-${item.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-navy/5 flex flex-col h-full group transition-all duration-300"
            >
              
              {/* Image banner */}
              <div className="relative h-48 overflow-hidden bg-navy/5">
                <img 
                  src={item.image} 
                  alt={item.title[language]} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Visual Category Pill on top */}
                <div className="absolute top-4 left-4 bg-gold text-navy text-[10px] font-bold uppercase tracking-widest py-1 px-3.5 rounded-full shadow border border-gold/15">
                  {item.category[language]}
                </div>
              </div>

              {/* Content body wrapper */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                
                <div className="space-y-2">
                  
                  {/* Calender metadata */}
                  <div className="flex items-center gap-1.5 text-[10px] text-slate font-bold uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5 text-gold-hover shrink-0" />
                    <span>{item.date}</span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold font-serif text-navy line-clamp-2 hover:text-gold-hover transition-colors">
                    {item.title[language]}
                  </h2>

                  <p className="text-xs text-slate line-clamp-3 leading-relaxed">
                    {item.content[language]}
                  </p>

                </div>

                <div className="flex items-center justify-between border-t border-navy/5 pt-4 mt-1">
                  
                  {/* Trigger reading description modal */}
                  <button
                    onClick={() => setSelectedNews(item)}
                    className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-navy hover:text-gold-hover transition-colors cursor-pointer"
                  >
                    <span>{isRtl ? 'اقرأ الخبر بالكامل' : 'Lire l’article'}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>

                  <button
                    onClick={() => {
                      setCurrentScreen('admission');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="py-1 px-3 bg-navy text-white text-[10px] font-bold uppercase tracking-widest rounded hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                  >
                    {isRtl ? 'سجل' : 'Réserver'}
                  </button>

                </div>

              </div>

            </div>
          ))}
        </div>

        {/* MODAL VIEW ON READ MORE */}
        {selectedNews && (
          <div id="news-details-modal" className="fixed inset-0 z-50 bg-navy/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div 
              className="bg-white rounded-2xl max-w-xl w-full border border-navy/10 overflow-hidden shadow-2xl flex flex-col relative animate-fade-in max-h-[90vh] overflow-y-auto"
              style={{ direction: isRtl ? 'rtl' : 'ltr' }}
            >
              
              {/* Close Button top-right corner */}
              <button 
                onClick={() => setSelectedNews(null)}
                className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} z-10 p-2 bg-navy/80 text-white hover:bg-gold hover:text-navy rounded-full transition-colors cursor-pointer`}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-48 bg-navy/5">
                <img 
                  src={selectedNews.image} 
                  alt={selectedNews.title[language]} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-navy/40 mix-blend-multiply"></div>
                <div className={`absolute bottom-4 left-4 right-4 text-white ${isRtl ? 'text-right' : 'text-left'}`}>
                  <span className="text-[9px] uppercase font-bold tracking-widest py-0.5 px-2.5 bg-gold text-navy rounded-full inline-block mb-1.5">{selectedNews.category[language]}</span>
                  <p className="text-xs opacity-80 uppercase tracking-widest font-semibold">{selectedNews.date}</p>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <h3 className="text-xl font-serif font-bold text-navy leading-snug">
                  {selectedNews.title[language]}
                </h3>

                <p className="text-xs sm:text-sm text-slate leading-relaxed font-sans max-h-[160px] overflow-y-auto pr-2">
                  {selectedNews.content[language]}
                </p>

                <div className="flex items-center justify-between border-t border-navy/5 pt-5 mt-4">
                  <div className="flex items-center gap-1 text-[10px] text-slate font-bold uppercase tracking-wider">
                    <Star className="w-4 h-4 text-gold shrink-0 animate-spin" />
                    <span>École Iliade Béjaïa</span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedNews(null);
                      setCurrentScreen('admission');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="py-2 px-5 bg-gold hover:bg-gold-hover text-navy text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    {isRtl ? 'سجل في هذه الدفعة' : 'S’inscrire à la session'}
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
