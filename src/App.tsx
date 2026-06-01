import React, { useState, useEffect } from 'react';
import { Language, Screen, Formation } from './types';
import { formations as initialFormations } from './data';

// Component imports
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import FormationsView from './components/FormationsView';
import FormationDetailView from './components/FormationDetailView';
import AdmissionView from './components/AdmissionView';
import ContactView from './components/ContactView';
import NewsView from './components/NewsView';
import AdminView from './components/AdminView';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { getSupabase } from './lib/supabase';

export default function App() {
  const [language, setLanguage] = useState<Language>('fr');
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedFormationId, setSelectedFormationId] = useState<string | null>(null);

  // Support accessing the admin portal via /admin pathname or #admin hash or ?page=admin search parameter
  useEffect(() => {
    const handleUrlRouting = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      const searchParams = new URLSearchParams(window.location.search);
      
      if (path.endsWith('/admin') || hash === '#/admin' || hash === '#admin' || searchParams.get('page') === 'admin') {
        setCurrentScreen('admin');
      }
    };

    handleUrlRouting();

    window.addEventListener('popstate', handleUrlRouting);
    window.addEventListener('hashchange', handleUrlRouting);

    return () => {
      window.removeEventListener('popstate', handleUrlRouting);
      window.removeEventListener('hashchange', handleUrlRouting);
    };
  }, []);

  // Dynamic formations state with migration to sanitize any local images
  const [formations, setFormations] = useState<Formation[]>(() => {
    const saved = localStorage.getItem('iliade_formations');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Formation[];
        let hasLocalImage = false;
        const migrated = parsed.map(form => {
          const isLocal = !form.image || 
            form.image.startsWith('file:') || 
            form.image.startsWith('blob:') || 
            form.image.includes(':\\') || 
            form.image.includes(':/') && !form.image.startsWith('http');
          
          if (isLocal) {
            hasLocalImage = true;
            const defaultForm = initialFormations.find(f => f.id === form.id);
            return {
              ...form,
              image: defaultForm ? defaultForm.image : 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800'
            };
          }
          return form;
        });

        if (hasLocalImage) {
          localStorage.setItem('iliade_formations', JSON.stringify(migrated));
          return migrated;
        }
        return parsed;
      } catch (e) {
        return initialFormations;
      }
    }
    return initialFormations;
  });

  // Fetch formations and modules dynamically from Supabase when connected
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;

    async function fetchFormations() {
      try {
        const { data: dbFormations, error: formError } = await supabase
          .from('cms_formations')
          .select('*')
          .order('display_order', { ascending: true });

        if (formError) throw formError;

        const { data: dbModules, error: modError } = await supabase
          .from('cms_programme_modules')
          .select('*')
          .order('display_order', { ascending: true });

        if (dbFormations) {
          const mappedFormations: Formation[] = dbFormations.map((dbRow: any) => {
            const linkedModules = dbModules 
              ? dbModules.filter((m: any) => m.formation_id === dbRow.id)
              : [];

            return {
              id: dbRow.id,
              category: dbRow.category,
              title: {
                fr: dbRow.title_fr || '',
                ar: dbRow.title_ar || ''
              },
              description: {
                fr: dbRow.description_fr || '',
                ar: dbRow.description_ar || ''
              },
              duration: {
                fr: dbRow.duration_fr || '',
                ar: dbRow.duration_ar || ''
              },
              certification: {
                fr: dbRow.certification_fr || '',
                ar: dbRow.certification_ar || ''
              },
              image: dbRow.image || '',
              overview: {
                fr: dbRow.overview_fr || '',
                ar: dbRow.overview_ar || ''
              },
              objectives: {
                fr: dbRow.objectives_fr || [],
                ar: dbRow.objectives_ar || []
              },
              requirements: {
                fr: dbRow.requirements_fr || [],
                ar: dbRow.requirements_ar || []
              },
              opportunities: {
                fr: dbRow.opportunities_fr || [],
                ar: dbRow.opportunities_ar || []
              },
              modules: {
                fr: linkedModules.length > 0 ? linkedModules.map((m: any) => m.title_fr) : [],
                ar: linkedModules.length > 0 ? linkedModules.map((m: any) => m.title_ar) : []
              },
              price: dbRow.price ? Number(dbRow.price) : undefined,
              promo_price: dbRow.promo_price ? Number(dbRow.promo_price) : null,
              status: dbRow.status === 'Draft' ? 'Draft' : 'Published'
            };
          });

          setFormations(mappedFormations);
        }
      } catch (err) {
        console.error('Error fetching formations from Supabase:', err);
      }
    }

    fetchFormations();
  }, []);

  // Sync formations to LocalStorage
  useEffect(() => {
    localStorage.setItem('iliade_formations', JSON.stringify(formations));
  }, [formations]);

  // Sync scroll behavior on screen change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentScreen]);

  const activeFormation = selectedFormationId 
    ? formations.find(f => f.id === selectedFormationId) 
    : null;

  const [userRole, setUserRole] = useState<'admin' | 'sub_admin'>('admin');

  return (
    <div 
      className="min-h-screen bg-ivory flex flex-col font-sans transition-colors duration-300" 
      style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
    >
      {/* Dynamic Header / Navigation bar */}
      <Navbar 
        language={language}
        setLanguage={setLanguage}
        currentScreen={currentScreen}
        setCurrentScreen={setCurrentScreen}
        setSelectedFormationId={setSelectedFormationId}
      />

      {/* Main Container Core View Routing */}
      <main className="flex-grow">
        {currentScreen === 'home' && (
          <HomeView 
            language={language}
            setCurrentScreen={setCurrentScreen}
            setSelectedFormationId={setSelectedFormationId}
            formations={formations}
          />
        )}

        {currentScreen === 'about' && (
          <AboutView language={language} />
        )}

        {currentScreen === 'formations' && (
          <FormationsView 
            language={language}
            onSelectFormation={(id) => {
              setSelectedFormationId(id);
              setCurrentScreen('formation-detail');
            }}
            setCurrentScreen={setCurrentScreen}
            formations={formations}
          />
        )}

        {currentScreen === 'formation-detail' && activeFormation ? (
          <FormationDetailView 
            language={language}
            formation={activeFormation}
            onBack={() => {
              setSelectedFormationId(null);
              setCurrentScreen('formations');
            }}
            setCurrentScreen={setCurrentScreen}
          />
        ) : currentScreen === 'formation-detail' ? (
          <div className="pt-32 pb-24 text-center">
            <p className="text-sm text-slate">Formation non trouvée ou indisponible actuellement.</p>
            <button 
              onClick={() => setCurrentScreen('formations')}
              className="mt-4 px-4 py-2 bg-navy text-white rounded-lg text-xs font-bold"
            >
              Retour aux Formations
            </button>
          </div>
        ) : null}

        {currentScreen === 'admission' && (
          <AdmissionView 
            language={language} 
            selectedFormationId={selectedFormationId}
            setSelectedFormationId={setSelectedFormationId}
            formations={formations}
          />
        )}

        {currentScreen === 'news' && (
          <NewsView 
            language={language}
            setCurrentScreen={setCurrentScreen}
          />
        )}

        {currentScreen === 'contact' && (
          <ContactView language={language} />
        )}

        {currentScreen === 'admin' && (
          <AdminView 
            language={language} 
            userRole={userRole}
            setUserRole={setUserRole}
            formations={formations}
            setFormations={setFormations}
          />
        )}
      </main>

      {/* Persistent Academic Footer */}
      <Footer 
        language={language} 
        setCurrentScreen={setCurrentScreen}
        setSelectedFormationId={setSelectedFormationId}
      />

      {/* Interactive WhatsApp Help desk button */}
      <FloatingWhatsApp language={language} />
    </div>
  );
}
