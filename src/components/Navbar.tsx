import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, GraduationCap } from 'lucide-react';
import { Language, Screen } from '../types';
import { motion, AnimatePresence } from 'motion/react';

// Drawer Stagger Variants
const drawerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1
    }
  }
};

const drawerItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 150, damping: 15 }
  }
};


interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
  setSelectedFormationId: (id: string | null) => void;
}

export default function Navbar({
  language,
  setLanguage,
  currentScreen,
  setCurrentScreen,
  setSelectedFormationId
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isRtl = language === 'ar';

  const menuItems = [
    { id: 'home', label: { fr: 'Accueil', ar: 'الرئيسية' } },
    { id: 'about', label: { fr: 'À propos', ar: 'من نحن' } },
    { id: 'formations', label: { fr: 'Nos Formations', ar: 'التكوينات' } },
    { id: 'news', label: { fr: 'Actualités', ar: 'الأخبار' } },
    { id: 'contact', label: { fr: 'Contact', ar: 'اتصل بنا' } }
  ];

  const handleNavigate = (screenId: Screen) => {
    if (screenId === 'formations') {
      setSelectedFormationId(null);
    }
    setCurrentScreen(screenId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'ar' : 'fr');
  };

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-navy/95 backdrop-blur-md shadow-lg py-4 border-b border-white/10 text-white' 
            : 'bg-ivory/90 backdrop-blur-sm py-5 border-b border-navy/5 text-navy'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            
            {/* Logo */}
            <div 
              id="navbar-logo-container"
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => handleNavigate('home')}
            >
              <div className={`p-1.5 rounded-lg transition-all duration-300 ${isScrolled ? 'bg-gold/15' : 'bg-navy/5'} w-11 h-11 flex items-center justify-center`}>
                <img 
                  src="/torche-antique-avec-le-feu-de-prométhée-grèce-211937349.svg" 
                  alt="Iliade Logo" 
                  className="w-8 h-8 object-contain group-hover:scale-110 transition-transform"
                  style={{ filter: isScrolled ? 'brightness(0) invert(1) sepia(1) saturate(5) hue-rotate(3deg)' : 'none' }} 
                />
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-bold font-serif tracking-widest ${isScrolled ? 'text-white' : 'text-navy'}`}>
                  ILIADE
                </span>
                <span className={`text-[10px] tracking-wider uppercase font-sans font-semibold ${isScrolled ? 'text-gold' : 'text-gold-hover'}`}>
                  {isRtl ? 'مدرسة فندقية سياحية' : 'Arts & Hospitality'}
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div id="desktop-menu" className="hidden md:flex items-center gap-8">
              {menuItems.map((item) => {
                const isActive = currentScreen === item.id || (item.id === 'formations' && currentScreen === 'formation-detail');
                return (
                  <button
                    key={item.id}
                    id={`menu-link-${item.id}`}
                    onClick={() => handleNavigate(item.id as Screen)}
                    className={`relative py-2 text-sm font-medium tracking-wide font-sans transition-colors cursor-pointer ${
                      isActive 
                        ? isScrolled ? 'text-gold' : 'text-gold-hover' 
                        : isScrolled ? 'text-white/80 hover:text-gold' : 'text-navy/80 hover:text-gold-hover'
                    }`}
                  >
                    {item.label[language]}
                    {isActive && (
                      <span className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${isScrolled ? 'bg-gold' : 'bg-gold-hover'}`} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Language Switcher & Sticky Action Button */}
            <div id="navbar-actions" className="hidden md:flex items-center gap-4">
              <button
                id="lang-switcher-btn"
                onClick={toggleLanguage}
                className={`flex items-center gap-1 text-xs font-semibold py-1.5 px-3 rounded-full uppercase border transition-all cursor-pointer ${
                  isScrolled 
                    ? 'border-white/20 hover:border-gold hover:text-gold text-white' 
                    : 'border-navy/20 hover:border-gold-hover hover:text-gold-hover text-navy'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                {language === 'fr' ? 'العربية' : 'Français'}
              </button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                id="navbar-cta-admission"
                onClick={() => handleNavigate('admission')}
                className={`py-2 px-5 text-xs font-semibold tracking-wide uppercase transition-all duration-300 rounded-lg shadow-md cursor-pointer ${
                  isScrolled 
                    ? 'bg-gold hover:bg-gold-hover text-navy shadow-gold/10 hover:shadow-gold/20' 
                    : 'bg-navy hover:bg-gold-hover hover:text-navy text-white shadow-navy/10'
                }`}
              >
                {isRtl ? 'سجل الآن' : "S'inscrire"}
              </motion.button>
            </div>

            {/* Mobile View Toggle and Language Button */}
            <div id="mobile-controls-row" className="flex md:hidden items-center gap-3">
              <button
                id="lang-switcher-mobile"
                onClick={toggleLanguage}
                className={`flex items-center gap-1 text-xs font-semibold py-1 px-2.5 rounded-full border transition-all ${
                  isOpen || isScrolled 
                    ? 'border-white/20 text-white' 
                    : 'border-navy/20 text-navy'
                }`}
              >
                <Globe className="w-3 h-3" />
                <span className="text-[10px] uppercase">{language === 'fr' ? 'AR' : 'FR'}</span>
              </button>

              <button
                id="mobile-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-lg flex items-center justify-center ${isOpen || isScrolled ? 'text-white' : 'text-navy'}`}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            id="mobile-drawer-overlay"
            initial={{ opacity: 0, x: isRtl ? "-100%" : "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? "-100%" : "100%" }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="fixed inset-0 z-30 bg-navy/95 backdrop-blur-lg flex flex-col overflow-y-auto py-20"
            style={{ direction: isRtl ? 'rtl' : 'ltr' }}
          >
            <motion.div 
              variants={drawerContainerVariants}
              initial="hidden"
              animate="visible"
              className="px-8 flex flex-col gap-6 text-center my-auto"
            >
              {menuItems.map((item) => {
                const isActive = currentScreen === item.id || (item.id === 'formations' && currentScreen === 'formation-detail');
                return (
                  <motion.button
                    variants={drawerItemVariants}
                    key={item.id}
                    id={`mobile-link-${item.id}`}
                    onClick={() => handleNavigate(item.id as Screen)}
                    className={`text-2xl font-serif tracking-wide py-2.5 min-h-[48px] flex items-center justify-center transition-all ${
                      isActive ? 'text-gold font-bold scale-105' : 'text-white/80 hover:text-gold'
                    }`}
                  >
                    {item.label[language]}
                  </motion.button>
                );
              })}

              <motion.div variants={drawerItemVariants} className="h-px bg-white/10 my-4" />

              <motion.button
                variants={drawerItemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                id="mobile-drawer-cta"
                onClick={() => handleNavigate('admission')}
                className="w-full py-4 min-h-[48px] bg-gold hover:bg-gold-hover text-navy font-bold tracking-wide rounded-xl shadow-lg shadow-gold/20 text-base cursor-pointer flex items-center justify-center"
              >
                {isRtl ? 'سجل الآن في دوراتنا' : 'S’inscrire à une formation'}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}
