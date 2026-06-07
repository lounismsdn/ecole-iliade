import React from 'react';
import { GraduationCap, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Award } from 'lucide-react';
import { Language, Screen } from '../types';

interface FooterProps {
  language: Language;
  setCurrentScreen: (screen: Screen) => void;
  setSelectedFormationId: (id: string | null) => void;
}

export default function Footer({ language, setCurrentScreen, setSelectedFormationId }: FooterProps) {
  const isRtl = language === 'ar';

  const handleNavigate = (screenId: Screen, formationId: string | null = null) => {
    if (formationId) {
      setSelectedFormationId(formationId);
      setCurrentScreen('formation-detail');
    } else {
      if (screenId === 'formations') {
        setSelectedFormationId(null);
      }
      setCurrentScreen(screenId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-navy text-white/90 pt-16 pb-8 border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Logo & Mission Statement */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate('home')}>
              <div className="p-1.5 rounded-lg bg-gold/15 w-11 h-11 flex items-center justify-center">
                <img 
                  src="/torche-antique-avec-le-feu-de-prométhée-grèce-211937349.svg" 
                  alt="Iliade Logo" 
                  className="w-8 h-8 object-contain filter brightness-0 invert sepia(1) saturate(5) hue-rotate(3deg)" 
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold font-serif tracking-widest text-white">ILIADE</span>
                <span className="text-[10px] tracking-wider uppercase text-gold font-semibold">
                  {isRtl ? 'مدرسة فندقية سياحية معتمدة' : 'Arts & Hospitality Academy'}
                </span>
              </div>
            </div>
            
            <p className="text-sm text-white/70 leading-relaxed font-sans mt-2">
              {isRtl 
                ? 'مدرسة إيلياد هي مؤسسة تكوين مهني معتمد من طرف الدولة، تختص بتدريس فنون الطبخ والحلويات، تسيير الاستقبال، والمهارات الخدمية العالية.'
                : 'École Iliade est un établissement agréé par l’État dédié à l’excellence professionnelle dans les métiers de bouche, de l’hébergement et du service.'}
            </p>

            <div className="flex items-center gap-2 text-xs bg-gold/10 text-gold font-medium py-2 px-3 rounded-lg border border-gold/20 w-fit">
              <Award className="w-4 h-4 shrink-0" />
              <span>{isRtl ? 'اعتماد رقم 213/وزارة التكوين' : 'Agrément Officiel de l’État'}</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-base font-semibold font-serif text-white tracking-wider border-b border-white/10 pb-2">
              {isRtl ? 'روابط سريعة' : 'Navigation'}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <button onClick={() => handleNavigate('home')} className="hover:text-gold transition-colors text-left cursor-pointer">
                  {isRtl ? 'الصفحة الرئيسية' : 'Page d’accueil'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('about')} className="hover:text-gold transition-colors text-left cursor-pointer">
                  {isRtl ? 'من نحن — À propos' : 'À propos de notre école'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('formations')} className="hover:text-gold transition-colors text-left cursor-pointer">
                  {isRtl ? 'كل التكوينات والدورات' : 'Toutes nos formations'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('admission')} className="hover:text-gold transition-colors text-left cursor-pointer flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping"></span>
                  {isRtl ? 'التسجيل الإداري الإلكتروني' : 'Inscription en ligne'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('news')} className="hover:text-gold transition-colors text-left cursor-pointer">
                  {isRtl ? 'آخر الأخبار والإعلانات' : 'Actualités & Agenda'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Feature Formations links directly */}
          <div className="flex flex-col gap-4">
            <h3 className="text-base font-semibold font-serif text-white tracking-wider border-b border-white/10 pb-2">
              {isRtl ? 'التكوينات الكبرى' : 'Diplômes Clés'}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <button onClick={() => handleNavigate('formations', 'cap-cuisine-hoteliere')} className="hover:text-gold text-white/70 transition-colors text-left cursor-pointer">
                  {isRtl ? 'شهادة كفاءة الطبخ الفندقي' : 'CAP Cuisine Hôtelière'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('formations', 'cap-patisserie')} className="hover:text-gold text-white/70 transition-colors text-left cursor-pointer">
                  {isRtl ? 'شهادة كفاءة صناعة الحلويات' : 'CAP Pâtisserie'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('formations', 'cap-reception')} className="hover:text-gold text-white/70 transition-colors text-left cursor-pointer">
                  {isRtl ? 'شهادة كفاءة موظف الاستقبال' : 'CAP Réception Hôtelière'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('formations', 'chef-de-rang')} className="hover:text-gold text-white/70 transition-colors text-left cursor-pointer">
                  {isRtl ? 'تكوين رئيس صف (سيرفيس)' : 'Chef de Rang'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('formations', 'pizzaiolo')} className="hover:text-gold text-white/70 transition-colors text-left cursor-pointer">
                  {isRtl ? 'تكوين صانع بيتزا محترف' : 'Pizzaiolo Professionnel'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Local Contact Info */}
          <div className="flex flex-col gap-4">
            <h3 className="text-base font-semibold font-serif text-white tracking-wider border-b border-white/10 pb-2">
              {isRtl ? 'معلومات الاتصال' : 'Administration'}
            </h3>
            <div className="flex flex-col gap-3 text-sm text-white/70">
              <div className="flex items-start gap-2">
                <MapPin className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <span>
                  {isRtl ? 'إقامة نوميديا، إديمكو، بجاية' : 'Résidence NUMIDIA, EDIMCO, Béjaïa'}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Phone className="w-4.5 h-4.5 text-gold shrink-0" />
                <span dir="ltr">0542 89 07 03 / 0697 64 89 80</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4.5 h-4.5 text-gold shrink-0" />
                <span className="break-all">contact@ecoleiliade.com</span>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex gap-3 mt-3">
              <a href="https://www.facebook.com/p/%C3%89cole-Iliade-100086708725102/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-gold/20 hover:text-gold rounded-lg transition-colors border border-white/10">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-gold/20 hover:text-gold rounded-lg transition-colors border border-white/10">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-gold/20 hover:text-gold rounded-lg transition-colors border border-white/10">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        <div className="h-px bg-white/10 my-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 text-center gap-4">
          <p>
            &copy; 2026 École Iliade. {isRtl ? 'جميع الحقوق محفوظة. مؤسسة معتمدة من طرف الدولة.' : 'Tous droits réservés. Établissement de Formation Agréé par l’État.'}
          </p>
          <div className="flex gap-4">
            <button onClick={() => handleNavigate('about')} className="hover:text-white transition-colors cursor-pointer">{isRtl ? 'سياسة الخصوصية' : 'Confidentialité'}</button>
            <button onClick={() => handleNavigate('about')} className="hover:text-white transition-colors cursor-pointer">{isRtl ? 'الشروط والأحكام' : 'Mentions légales'}</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
