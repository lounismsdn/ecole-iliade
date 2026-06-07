import React, { useState, useEffect, useRef } from 'react';
import { 
  Check, Plus, Edit, Trash2, Eye, Calendar, Phone, Mail, 
  FileText, Upload, AlertCircle, RefreshCw, Layers, LayoutGrid, 
  Image, Settings, Database, ArrowUp, ArrowDown, User, Heart, 
  Video, Play, ExternalLink, HelpCircle, Info, Lock, Globe, FileCode2, History,
  BookOpen, DollarSign, Landmark, MapPin
} from 'lucide-react';
import { Language, Formation } from '../types';
import { formations as initialFormations, testimonials as initialTestimonials } from '../data';
import { getSupabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'motion/react';

interface AdminCMSViewProps {
  language: Language;
  formations: Formation[];
  setFormations: React.Dispatch<React.SetStateAction<Formation[]>>;
}

interface AuditLog {
  id: string;
  admin_user: string;
  action_type: 'INSERT' | 'UPDATE' | 'DELETE' | 'RESTORE';
  target_table: string;
  record_id: string;
  previous_value: any;
  new_value: any;
  timestamp: string;
}

interface Campus {
  id: string;
  name: { fr: string; ar: string };
  address: { fr: string; ar: string };
  city: { fr: string; ar: string };
  wilaya: { fr: string; ar: string };
  google_maps_url: string;
  gps_coordinates: string;
  contact_number: string;
  email: string;
  description: { fr: string; ar: string };
  images: string[];
  available_formations: string[];
  active: boolean;
}

interface StaffMember {
  id: string;
  full_name: string;
  position: { fr: string; ar: string };
  bio: { fr: string; ar: string };
  image_url: string;
  qualifications: string[];
  social_links: { twitter?: string; linkedin?: string; email?: string };
  contact_info: string;
  status: 'Draft' | 'Published';
}

interface Testimonial {
  id: string;
  student_name: string;
  formation_id: string;
  testimonial_text: { fr: string; ar: string };
  student_image: string;
  rating: number;
  approved: boolean;
}

interface MediaItem {
  id: string;
  name: string;
  size: string;
  file_type: string;
  url: string;
  folder: string;
  created_at: string;
}

interface VideoItem {
  id: string;
  formation_id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  video_type: 'youtube' | 'vimeo' | 'self-hosted' | 'upload';
  video_url: string;
  duration: string;
  is_featured: boolean;
  display_order: number;
  status: 'Draft' | 'Published';
}

interface PageBlock {
  hero_headline: { fr: string; ar: string };
  hero_paragraph: { fr: string; ar: string };
  hero_btn_text: { fr: string; ar: string };
  about_title: { fr: string; ar: string };
  about_paragraph: { fr: string; ar: string };
  cta_title: { fr: string; ar: string };
  cta_subtitle: { fr: string; ar: string };
}

export default function AdminCMSView({ language, formations, setFormations }: AdminCMSViewProps) {
  const isRtl = language === 'ar';
  const isSupabaseConnected = getSupabase() !== null;

  // Active module tab
  const [activeModule, setActiveModule] = useState<string>('formations');
  const [livePreviewEnabled, setLivePreviewEnabled] = useState<boolean>(true);

  // Editing state for formations
  const [editingFormation, setEditingFormation] = useState<Formation | null>(null);
  const [isCreatingFormation, setIsCreatingFormation] = useState<boolean>(false);
  const [formationForm, setFormationForm] = useState<Formation | null>(null);

  const [curriculumTab, setCurriculumTab] = useState<'modules' | 'objectives' | 'requirements' | 'opportunities'>('modules');
  const [newFrItem, setNewFrItem] = useState<string>('');
  const [newArItem, setNewArItem] = useState<string>('');

  const createEmptyFormation = (): Formation => ({
    id: `formation-${Date.now()}`,
    category: 'diplomante',
    title: { fr: '', ar: '' },
    description: { fr: '', ar: '' },
    duration: { fr: '', ar: '' },
    certification: { fr: '', ar: '' },
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    overview: { fr: '', ar: '' },
    objectives: { fr: [], ar: [] },
    modules: { fr: [], ar: [] },
    requirements: { fr: [], ar: [] },
    opportunities: { fr: [], ar: [] },
    price: 45000,
    promo_price: null,
    status: 'Draft',
    video_url: ''
  });

  const handleAddCurriculumItem = (lang: 'fr' | 'ar') => {
    if (!formationForm) return;
    const newItem = lang === 'fr' ? newFrItem.trim() : newArItem.trim();
    if (!newItem) return;

    const currentArray = formationForm[curriculumTab]?.[lang] || [];
    const updatedArray = [...currentArray, newItem];

    setFormationForm({
      ...formationForm,
      [curriculumTab]: {
        ...formationForm[curriculumTab],
        [lang]: updatedArray
      }
    });

    if (lang === 'fr') setNewFrItem('');
    else setNewArItem('');
  };

  const handleRemoveCurriculumItem = (lang: 'fr' | 'ar', index: number) => {
    if (!formationForm) return;
    const currentArray = formationForm[curriculumTab]?.[lang] || [];
    const updatedArray = currentArray.filter((_, idx) => idx !== index);

    setFormationForm({
      ...formationForm,
      [curriculumTab]: {
        ...formationForm[curriculumTab],
        [lang]: updatedArray
      }
    });
  };

  const handleSaveFormation = () => {
    if (!formationForm) return;
    if (!formationForm.title.fr || !formationForm.title.ar) {
      alert(isRtl ? 'عذراً! يرجى إدخال عنوان التخصص باللغتين الفرنسية والعربية.' : 'Veuillez saisir le titre de la formation en français et en arabe');
      return;
    }

    const oldState = [...formations];
    let updated: Formation[];

    if (isCreatingFormation) {
      updated = [...formations, formationForm];
      logAction('INSERT', 'cms_formations', formationForm.id, null, formationForm);
    } else {
      updated = formations.map(f => f.id === formationForm.id ? formationForm : f);
      logAction('UPDATE', 'cms_formations', formationForm.id, oldState.find(x => x.id === formationForm.id), formationForm);
    }

    setFormations(updated);
    setFormationForm(null);
    setEditingFormation(null);
    setIsCreatingFormation(false);
    
    // Propose update to Supabase
    const supabase = getSupabase();
    if (supabase) {
      async function syncToSupabase() {
        try {
          const { error: formError } = await supabase.from('cms_formations').upsert({
            id: formationForm!.id,
            category: formationForm!.category,
            title_fr: formationForm!.title.fr,
            title_ar: formationForm!.title.ar,
            description_fr: formationForm!.description.fr,
            description_ar: formationForm!.description.ar,
            duration_fr: formationForm!.duration.fr,
            duration_ar: formationForm!.duration.ar,
            certification_fr: formationForm!.certification.fr,
            certification_ar: formationForm!.certification.ar,
            image: formationForm!.image,
            overview_fr: formationForm!.overview.fr,
            overview_ar: formationForm!.overview.ar,
            objectives_fr: formationForm!.objectives.fr,
            objectives_ar: formationForm!.objectives.ar,
            requirements_fr: formationForm!.requirements.fr,
            requirements_ar: formationForm!.requirements.ar,
            opportunities_fr: formationForm!.opportunities.fr,
            opportunities_ar: formationForm!.opportunities.ar,
            price: formationForm!.price || 0,
            promo_price: formationForm!.promo_price || null,
            status: formationForm!.status || 'Published'
          });

          if (formError) throw formError;

          // Sync modules
          const { error: delError } = await supabase
            .from('cms_programme_modules')
            .delete()
            .eq('formation_id', formationForm!.id);

          if (delError) throw delError;

          if (formationForm!.modules.fr.length > 0) {
            const modulesToInsert = formationForm!.modules.fr.map((frTitle, idx) => ({
              formation_id: formationForm!.id,
              title_fr: frTitle,
              title_ar: formationForm!.modules.ar[idx] || frTitle,
              display_order: idx
            }));

            const { error: insError } = await supabase
              .from('cms_programme_modules')
              .insert(modulesToInsert);

            if (insError) throw insError;
          }
        } catch (e: any) {
          console.error("Error syncing formation to Supabase:", e.message);
        }
      }

      syncToSupabase();
    }
  };

  const handleDeleteFormation = (formationId: string) => {
    if (confirm(isRtl ? 'هل تريد حذف هذا التخصص نهائياً؟' : 'Supprimer cette formation ?')) {
      const oldState = [...formations];
      const nextFormations = formations.filter(item => item.id !== formationId);
      setFormations(nextFormations);
      logAction('DELETE', 'cms_formations', formationId, oldState, nextFormations);

      const supabase = getSupabase();
      if (supabase) {
        supabase.from('cms_formations').delete().eq('id', formationId).then(({ error }) => {
          if (error) console.error("Error deleting from Supabase:", error);
        });
      }
    }
  };

  const handleUpdatePrice = (formationId: string, price: number, promoPrice: number | null) => {
    const oldState = [...formations];
    const updated = formations.map(item => item.id === formationId ? { ...item, price, promo_price: promoPrice } : item);
    setFormations(updated);
    logAction('UPDATE', 'cms_formations', formationId, oldState.find(x => x.id === formationId), { price, promo_price: promoPrice });

    const supabase = getSupabase();
    if (supabase) {
      supabase.from('cms_formations').update({
        price,
        promo_price: promoPrice
      }).eq('id', formationId).then(({ error }) => {
        if (error) console.error("Error updating price on Supabase:", error);
      });
    }
  };

  const [campuses, setCampuses] = useState<Campus[]>(() => {
    const saved = localStorage.getItem('iliade_campuses');
    return saved ? JSON.parse(saved) : [
      {
        id: 'campus-bejaia',
        name: { fr: 'Campus NUMIDIA (Béjaïa)', ar: 'حرم نوميديا (بجاية)' },
        address: { fr: 'Résidence NUMIDIA, Rue MAHFOUDI Fatah, EDIMCO', ar: 'إقامة نوميديا، شارع محفوظي فاتح، إديمكو' },
        city: { fr: 'Béjaïa', ar: 'بجاية' },
        wilaya: { fr: 'Béjaïa (06)', ar: 'بجاية (06)' },
        google_maps_url: 'https://maps.google.com',
        gps_coordinates: '36.7511, 5.0594',
        contact_number: '0542 890703',
        email: 'bejaia@ecoleiliade.com',
        description: { fr: 'Notre campus principal situé au cœur de Béjaïa, équipé de cuisines professionnelles modernes.', ar: 'حرمنا الرئيسي الواقع في قلب بجاية، مجهز بمطابخ مهنية حديثة وورش تدريب متميزة.' },
        images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'],
        available_formations: ['cap-cuisine-hoteliere', 'cap-patisserie', 'pizzaiolo'],
        active: true
      }
    ];
  });

  const [staff, setStaff] = useState<StaffMember[]>(() => {
    const saved = localStorage.getItem('iliade_staff');
    return saved ? JSON.parse(saved) : [
      {
        id: 'staff-1',
        full_name: 'Chef Merzak Amri',
        position: { fr: 'Instructeur Principal de Cuisine', ar: 'كبير مدربي فنون الطهي الفندقي' },
        bio: { fr: 'Plus de 15 ans d’expérience en hôtellerie de luxe et restauration internationale.', ar: 'أكثر من 15 سنة خبرة في الفنادق المصنفة والطبخ الفاخر.' },
        image_url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=150',
        qualifications: ['Master Chef d’Algérie', 'Expert HACCP'],
        social_links: { linkedin: 'https://linkedin.com' },
        contact_info: 'chef.amri@ecoleiliade.com',
        status: 'Published'
      }
    ];
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('iliade_testimonials');
    return saved ? JSON.parse(saved) : initialTestimonials.map(t => ({
      id: t.id,
      student_name: t.name,
      formation_id: 'cap-cuisine-hoteliere',
      testimonial_text: t.text,
      student_image: t.avatar,
      rating: t.rating,
      approved: true
    }));
  });

  const [mediaLibrary, setMediaLibrary] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem('iliade_media_library');
    return saved ? JSON.parse(saved) : [
      { id: 'med-1', name: 'banner_cuisine.jpg', size: '1.2 MB', file_type: 'image/jpeg', url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800', folder: 'banners', created_at: new Date().toISOString() },
      { id: 'med-2', name: 'banner_patisserie.jpg', size: '980 KB', file_type: 'image/jpeg', url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800', folder: 'banners', created_at: new Date().toISOString() },
      { id: 'med-3', name: 'reception_desk.jpg', size: '1.5 MB', file_type: 'image/jpeg', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800', folder: 'banners', created_at: new Date().toISOString() }
    ];
  });

  const [videos, setVideos] = useState<VideoItem[]>(() => {
    const saved = localStorage.getItem('iliade_videos');
    return saved ? JSON.parse(saved) : [
      {
        id: 'vid-1',
        formation_id: 'cap-cuisine-hoteliere',
        title: 'Démo Techniques de Coupe Professionnelles',
        description: 'Vidéo de présentation sur les techniques de base enseignées au campus.',
        thumbnail_url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
        video_type: 'youtube',
        video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        duration: '04:15',
        is_featured: true,
        display_order: 1,
        status: 'Published'
      }
    ];
  });

  const [seoMetadata, setSeoMetadata] = useState<Record<string, any>>(() => {
    const saved = localStorage.getItem('iliade_seo');
    return saved ? JSON.parse(saved) : {
      home: { meta_title: 'École Iliade | Formations Gastronomie & Hôtellerie à Béjaïa', meta_description: 'Devenez chef cuisinier, pâtissier professionnel ou réceptionniste d’élite. Formations CAP agréées par l’État à Béjaïa.', canonical_url: 'https://ecoleiliade.com', url_slug: 'home' },
      about: { meta_title: 'À propos de nous | École Iliade Béjaïa', meta_description: 'Découvrez notre histoire, nos campus et nos engagements d’excellence pédagogique.', canonical_url: 'https://ecoleiliade.com/about', url_slug: 'about' }
    };
  });

  const [homepageSections, setHomepageSections] = useState<any[]>(() => {
    const saved = localStorage.getItem('iliade_sections');
    return saved ? JSON.parse(saved) : [
      { section_type: 'hero', display_order: 1, config: { headline_fr: "LinkFlow: Close the rift linking signals and action.", headline_ar: "تشكيل الإشارات المتناثرة إلى نتائج ملموسة وناجحة.", enabled: true } },
      { section_type: 'features', display_order: 2, config: { enabled: true } },
      { section_type: 'highlights', display_order: 3, config: { enabled: true, title_fr: 'Formations Vedettes', title_ar: 'تخصصاتنا المميزة' } },
      { section_type: 'stats', display_order: 4, config: { enabled: true } },
      { section_type: 'testimonials', display_order: 5, config: { enabled: true } }
    ];
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('iliade_audit_logs');
    return saved ? JSON.parse(saved) : [
      {
        id: 'log-1',
        admin_user: 'admin',
        action_type: 'UPDATE',
        target_table: 'cms_formations',
        record_id: 'cap-cuisine-hoteliere',
        previous_value: { price: 42000 },
        new_value: { price: 45000 },
        timestamp: new Date().toISOString()
      }
    ];
  });

  const [pageBlocks, setPageBlocks] = useState<PageBlock>(() => {
    const saved = localStorage.getItem('iliade_page_blocks');
    return saved ? JSON.parse(saved) : {
      hero_headline: { fr: "L’Excellence Académique des Métiers Hôteliers", ar: "التميز الأكاديمي والتدريب الفندقي الراقي" },
      hero_paragraph: { fr: "Maîtrisez les arts culinaires et la gastronomie moderne avec nos CAP officiels agréés par l’État à Béjaïa.", ar: "احترف فنون الطهي والحلويات مع شهادات كفاءة الدولة المعتمدة في حرم نوميديا بجاية." },
      hero_btn_text: { fr: "Découvrir nos formations", ar: "استكشف تخصصاتنا" },
      about_title: { fr: "L'art de transmettre la passion", ar: "فن ومهارة نقل الشغف والذوق" },
      about_paragraph: { fr: "Fondée par des professionnels passionnés, l’École Iliade prépare les leaders de la gastronomie de demain.", ar: "تأسست مدرسة إيلياد لتأهيل جيل متميز من الطهاة الحرفيين ومسؤولي الفنادق." },
      cta_title: { fr: "Construisez votre avenir gastronomique dès aujourd’hui", ar: "ابنِ مستقبلك المهني في الطهي معنا اليوم" },
      cta_subtitle: { fr: "Les inscriptions pour la session 2026 sont officiellement ouvertes. Places limitées.", ar: "التسجيلات للموسم التدريبي الجديد مفتوحة حالياً. المقاعد محدودة جداً." }
    };
  });

  useEffect(() => {
    localStorage.setItem('iliade_campuses', JSON.stringify(campuses));
  }, [campuses]);

  useEffect(() => {
    localStorage.setItem('iliade_staff', JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    localStorage.setItem('iliade_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('iliade_media_library', JSON.stringify(mediaLibrary));
  }, [mediaLibrary]);

  useEffect(() => {
    localStorage.setItem('iliade_videos', JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem('iliade_seo', JSON.stringify(seoMetadata));
  }, [seoMetadata]);

  useEffect(() => {
    localStorage.setItem('iliade_sections', JSON.stringify(homepageSections));
  }, [homepageSections]);

  useEffect(() => {
    localStorage.setItem('iliade_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem('iliade_page_blocks', JSON.stringify(pageBlocks));
  }, [pageBlocks]);

  // Log changes helper
  const logAction = (action_type: AuditLog['action_type'], target_table: string, record_id: string, previous_value: any, new_value: any) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      admin_user: 'admin',
      action_type,
      target_table,
      record_id,
      previous_value,
      new_value,
      timestamp: new Date().toISOString()
    };
    const updatedLogs = [newLog, ...auditLogs];
    setAuditLogs(updatedLogs);

    // Sync database audit logs if connected
    const supabase = getSupabase();
    if (supabase) {
      supabase.from('cms_audit_logs').insert({
        admin_user: newLog.admin_user,
        action_type: newLog.action_type,
        target_table: newLog.target_table,
        record_id: newLog.record_id,
        previous_value: newLog.previous_value,
        new_value: newLog.new_value
      }).then(({ error }: any) => {
        if (error) console.error("Error logging to Supabase:", error);
      });
    }
  };

  // Rollback logic
  const handleRollback = (log: AuditLog) => {
    if (confirm(isRtl ? "هل أنت متأكد من استعادة هذه القيمة السابقة؟" : "Voulez-vous restaurer cette version précédente ?")) {
      const prev = log.previous_value;
      if (!prev) return;

      if (log.target_table === 'cms_formations') {
        const oldState = formations.find(f => f.id === log.record_id);
        setFormations(prevList => prevList.map(f => f.id === log.record_id ? { ...f, ...prev } : f));
        logAction('RESTORE', 'cms_formations', log.record_id, oldState, prev);
      } else if (log.target_table === 'page_blocks') {
        const oldState = { ...pageBlocks };
        setPageBlocks(prevBlocks => ({ ...prevBlocks, ...prev }));
        logAction('RESTORE', 'page_blocks', 'static_pages', oldState, prev);
      }
      alert(isRtl ? "تمت استعادة القيمة بنجاح" : "Restauration effectuée avec succès !");
    }
  };

  // Drag and Drop (Simulated via arrows) for formations
  const moveFormation = (index: number, direction: 'up' | 'down') => {
    const updated = [...formations];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= updated.length) return;

    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;

    const oldState = [...formations];
    setFormations(updated);
    logAction('UPDATE', 'cms_formations', 'reorder', oldState, updated);
  };

  // Simulated Media File uploads
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingMediaKey, setUploadingMediaKey] = useState<string | null>(null);
  const [mediaUploadProgress, setMediaUploadProgress] = useState<number>(0);

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadingMediaKey(file.name);
      setMediaUploadProgress(10);

      const interval = setInterval(() => {
        setMediaUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            const newItem: MediaItem = {
              id: `med-${Date.now()}`,
              name: file.name,
              size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
              file_type: file.type || 'image/jpeg',
              url: URL.createObjectURL(file), // Local blob simulation URL
              folder: 'uploads',
              created_at: new Date().toISOString()
            };
            setMediaLibrary(prevList => [newItem, ...prevList]);
            setUploadingMediaKey(null);
            logAction('INSERT', 'cms_media_library', newItem.id, null, newItem);
            return 100;
          }
          return prev + 30;
        });
      }, 200);
    }
  };

  // Sidebar config
  const navItems = [
    { id: 'formations', label: { fr: 'Formations', ar: 'التكوينات والدروس' }, icon: BookOpenIcon },
    { id: 'pricing', label: { fr: 'Tarifs & Plans', ar: 'تسيير الأسعار' }, icon: DollarSignIcon },
    { id: 'campuses', label: { fr: 'Campuses', ar: 'الحرم الجامعي والفروع' }, icon: LandmarkIcon },
    { id: 'pages', label: { fr: 'Pages CMS', ar: 'محرر الصفحات الثابتة' }, icon: GlobeIcon },
    { id: 'sections', label: { fr: 'Sections Accueil', ar: 'ترتيب الواجهة الرئيسية' }, icon: LayersIcon },
    { id: 'staff', label: { fr: 'Membres du Staff', ar: 'إدارة الأساتذة والمكونين' }, icon: UserIcon },
    { id: 'testimonials', label: { fr: 'Témoignages', ar: 'الآراء والمراجعات' }, icon: HeartIcon },
    { id: 'media', label: { fr: 'Médiathèque', ar: 'مكتبة الوسائط والملفات' }, icon: ImageIcon },
    { id: 'seo', label: { fr: 'SEO & Meta Tags', ar: 'تسيير السيو SEO' }, icon: FileCode2Icon },
    { id: 'videos', label: { fr: 'Formation Vidéos', ar: 'مقاطع الفيديو الترويجية' }, icon: VideoIcon },
    { id: 'audit', label: { fr: 'Logs & Audit', ar: 'سجل التغييرات والتراجع' }, icon: HistoryIcon }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-[85vh] bg-slate-50 p-1 md:p-4 text-xs font-sans text-slate-800">
      
      {/* 1. Sidebar Panel Nav */}
      <div className="w-full lg:w-64 bg-white rounded-2xl border border-slate-200/60 p-4 shadow-sm shrink-0 flex flex-col gap-2">
        <div className="mb-4 pb-3 border-b border-slate-100">
          <h2 className="text-sm font-serif font-bold text-navy flex items-center gap-2">
            <Settings className="w-4 h-4 text-gold-hover animate-spin-slow" />
            <span>{isRtl ? 'بوابة إدارة المحتوى' : 'CMS Content Manager'}</span>
          </h2>
          <p className="text-[10px] text-slate-400 mt-1 uppercase font-semibold tracking-wider flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isSupabaseConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-pulse'}`} />
            <span>{isSupabaseConnected ? 'Supabase Sync Active' : 'Offline Local Storage'}</span>
          </p>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`flex items-center gap-3 py-3 px-4 rounded-xl font-bold transition-all text-left cursor-pointer ${
                isActive 
                  ? 'bg-navy text-white shadow-md' 
                  : 'text-navy hover:bg-gold/5 hover:text-gold-hover'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-gold' : 'text-navy'}`} />
              <span className="truncate">{item.label[language]}</span>
            </button>
          );
        })}
      </div>

      {/* 2. Main CMS Workspace Wrapper */}
      <div className="flex-1 flex flex-col xl:flex-row gap-6">
        
        <div className="flex-1 bg-white rounded-2xl border border-slate-200/60 p-6 md:p-8 shadow-sm flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10px] bg-gold/10 text-gold-hover py-0.5 px-2 rounded-full font-bold uppercase tracking-wider">
                Module {navItems.findIndex(n => n.id === activeModule) + 1}
              </span>
              <h2 className="text-xl font-serif font-bold text-navy mt-1">
                {navItems.find(n => n.id === activeModule)?.label[language]}
              </h2>
            </div>
            
            <button
              onClick={() => setLivePreviewEnabled(!livePreviewEnabled)}
              className={`py-1.5 px-3 rounded-lg font-bold border text-[10px] uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                livePreviewEnabled
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-navy border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{isRtl ? 'معاينة مباشرة' : 'Preview'}</span>
            </button>
          </div>

          {/* Core modules switch router */}
          <div className="flex-1">
            
            {/* MODULE 1 & 2: Formations & Program Builder */}
            {activeModule === 'formations' && (
              formationForm ? (
                // EDITING / CREATING MODE
                <div className="flex flex-col gap-6 animate-fade-in font-sans text-xs">
                  {/* Form Header */}
                  <div className="flex items-center justify-between border-b pb-4">
                    <div>
                      <h3 className="text-base font-serif font-bold text-navy">
                        {isCreatingFormation 
                          ? (isRtl ? 'إنشاء تخصص دراسي جديد' : 'Créer un nouveau Cursus')
                          : (isRtl ? `تعديل التخصص: ${editingFormation?.title[language]}` : `Modifier la formation : ${editingFormation?.title[language]}`)}
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {isRtl ? 'أدخل تفاصيل ومكونات التخصص باللغتين الفرنسية والعربية.' : 'Configurez les détails, le curriculum et les paramètres d’accès de cette spécialité.'}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          setFormationForm(null);
                          setEditingFormation(null);
                          setIsCreatingFormation(false);
                        }}
                        className="py-2 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                      >
                        {isRtl ? 'إلغاء' : 'Annuler'}
                      </button>
                      <button 
                        onClick={handleSaveFormation}
                        className="py-2 px-5 bg-navy hover:bg-gold hover:text-navy text-white font-bold uppercase tracking-wider rounded-lg transition-all shadow-md cursor-pointer"
                      >
                        {isRtl ? 'حفظ التغييرات' : 'Enregistrer'}
                      </button>
                    </div>
                  </div>

                  {/* Form Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* LEFT COLUMN: FRENCH FIELDS */}
                    <div className="space-y-4 bg-slate-50/50 p-5 rounded-2xl border border-slate-100">
                      <h4 className="font-bold text-navy uppercase tracking-wider text-[10px] border-b pb-2 mb-2">1. CONTENUS EN FRANÇAIS</h4>
                      
                      <div className="flex flex-col gap-1">
                        <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">Titre du Cursus (FR) *</label>
                        <input 
                          type="text" 
                          value={formationForm.title.fr}
                          onChange={(e) => setFormationForm({ ...formationForm, title: { ...formationForm.title, fr: e.target.value } })}
                          className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none" 
                          placeholder="e.g. CAP Cuisine Hôtelière"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">Brève Description (FR) *</label>
                        <textarea 
                          value={formationForm.description.fr}
                          rows={2}
                          onChange={(e) => setFormationForm({ ...formationForm, description: { ...formationForm.description, fr: e.target.value } })}
                          className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none leading-relaxed" 
                          placeholder="e.g. Apprenez les techniques professionnelles de cuisine..."
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">Aperçu Détaillé (Overview FR) *</label>
                        <textarea 
                          value={formationForm.overview.fr}
                          rows={4}
                          onChange={(e) => setFormationForm({ ...formationForm, overview: { ...formationForm.overview, fr: e.target.value } })}
                          className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none leading-relaxed" 
                          placeholder="e.g. La formation CAP Cuisine Hôtelière permet d'acquérir les compétences..."
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">Durée (FR) *</label>
                          <input 
                            type="text" 
                            value={formationForm.duration.fr}
                            onChange={(e) => setFormationForm({ ...formationForm, duration: { ...formationForm.duration, fr: e.target.value } })}
                            className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none" 
                            placeholder="e.g. 12 Mois + Stage"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">Certification (FR) *</label>
                          <input 
                            type="text" 
                            value={formationForm.certification.fr}
                            onChange={(e) => setFormationForm({ ...formationForm, certification: { ...formationForm.certification, fr: e.target.value } })}
                            className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none" 
                            placeholder="e.g. Diplôme d'État (CAP)"
                          />
                        </div>
                      </div>
                    </div>

                    {/* RIGHT COLUMN: ARABIC FIELDS */}
                    <div className="space-y-4 bg-slate-50/50 p-5 rounded-2xl border border-slate-100" style={{ direction: 'rtl' }}>
                      <h4 className="font-bold text-navy uppercase tracking-wider text-[10px] border-b pb-2 mb-2 text-right">2. المحتوى باللغة العربية</h4>
                      
                      <div className="flex flex-col gap-1 text-right">
                        <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">اسم التخصص الدراسي (العربية) *</label>
                        <input 
                          type="text" 
                          value={formationForm.title.ar}
                          onChange={(e) => setFormationForm({ ...formationForm, title: { ...formationForm.title, ar: e.target.value } })}
                          className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none text-right" 
                          placeholder="مثال: شهادة الكفاءة: الطبخ الفندقي"
                        />
                      </div>

                      <div className="flex flex-col gap-1 text-right">
                        <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">وصف مختصر للتخصص (العربية) *</label>
                        <textarea 
                          value={formationForm.description.ar}
                          rows={2}
                          onChange={(e) => setFormationForm({ ...formationForm, description: { ...formationForm.description, ar: e.target.value } })}
                          className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none leading-relaxed text-right" 
                          placeholder="مثال: تعلم التقنيات الاحترافية للطبخ العصري والتقليدي..."
                        />
                      </div>

                      <div className="flex flex-col gap-1 text-right">
                        <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">نظرة عامة مفصلة (العربية) *</label>
                        <textarea 
                          value={formationForm.overview.ar}
                          rows={4}
                          onChange={(e) => setFormationForm({ ...formationForm, overview: { ...formationForm.overview, ar: e.target.value } })}
                          className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none leading-relaxed text-right" 
                          placeholder="مثال: تتيح شهادة الكفاءة المهنية في الطبخ الفندقي للطلاب اكتساب المهارات..."
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-right">
                        <div className="flex flex-col gap-1 text-right">
                          <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">المدة (العربية) *</label>
                          <input 
                            type="text" 
                            value={formationForm.duration.ar}
                            onChange={(e) => setFormationForm({ ...formationForm, duration: { ...formationForm.duration, ar: e.target.value } })}
                            className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none text-right" 
                            placeholder="مثال: 12 شهراً + تربص تطبيقي"
                          />
                        </div>
                        <div className="flex flex-col gap-1 text-right">
                          <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">الشهادة الممنوحة (العربية) *</label>
                          <input 
                            type="text" 
                            value={formationForm.certification.ar}
                            onChange={(e) => setFormationForm({ ...formationForm, certification: { ...formationForm.certification, ar: e.target.value } })}
                            className="p-2.5 bg-white border border-slate-200 rounded-xl outline-none text-right" 
                            placeholder="مثال: شهادة كفاءة مهنية معتمدة"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SETTINGS AND IMAGES ROW */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">{isRtl ? 'تصنيف الدورة:' : 'Catégorie du cursus *'}</label>
                      <select 
                        value={formationForm.category}
                        onChange={(e) => setFormationForm({ ...formationForm, category: e.target.value as any })}
                        className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-semibold text-navy cursor-pointer"
                      >
                        <option value="diplomante">{isRtl ? 'شهادة كفاءة دولة (CAP)' : 'Diplômante CAP'}</option>
                        <option value="qualifiante">{isRtl ? 'تأهيل سريع مكثف' : 'Qualifiante rapide'}</option>
                        <option value="carte">{isRtl ? 'تكوينات اختيارية' : 'À la Carte'}</option>
                        <option value="atelier">{isRtl ? 'ورشة عمل فنية' : 'Atelier d’art'}</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">{isRtl ? 'السعر الأساسي (دج):' : 'Tarif Normal (DA) *'}</label>
                      <input 
                        type="number" 
                        value={formationForm.price !== undefined && formationForm.price !== null ? formationForm.price : ''}
                        onChange={(e) => setFormationForm({ ...formationForm, price: e.target.value ? Number(e.target.value) : 0 })}
                        className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">{isRtl ? 'السعر الترويجي (اختياري):' : 'Promo Price (DA - Optionnel)'}</label>
                      <input 
                        type="number" 
                        placeholder="Aucune promo"
                        value={formationForm.promo_price || ''}
                        onChange={(e) => setFormationForm({ ...formationForm, promo_price: e.target.value ? Number(e.target.value) : null })}
                        className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">{isRtl ? 'حالة النشر:' : 'Statut de publication *'}</label>
                      <select 
                        value={formationForm.status || 'Draft'}
                        onChange={(e) => setFormationForm({ ...formationForm, status: e.target.value as any })}
                        className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-semibold text-navy cursor-pointer"
                      >
                        <option value="Published">{isRtl ? 'منشور للعامة (Published)' : 'Publié (Published)'}</option>
                        <option value="Draft">{isRtl ? 'مسودة إدارية (Draft)' : 'Brouillon (Draft)'}</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">{isRtl ? 'رابط الصورة البصرية:' : 'Image principale (Url) *'}</label>
                      <input 
                        type="text" 
                        value={formationForm.image}
                        onChange={(e) => setFormationForm({ ...formationForm, image: e.target.value })}
                        className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">{isRtl ? 'رابط مقطع الفيديو الترويجي:' : 'Lien Vidéo (YouTube / Playbook)'}</label>
                      <input 
                        type="text" 
                        placeholder="e.g. https://youtube.com/..."
                        value={formationForm.video_url || ''}
                        onChange={(e) => setFormationForm({ ...formationForm, video_url: e.target.value })}
                        className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                      />
                    </div>
                  </div>

                  {/* DETAILED CURRICULUM & PROGRAMME BUILDER SECTION */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b pb-3">
                      <div>
                        <h4 className="font-serif font-bold text-navy text-sm uppercase tracking-wider">
                          {isRtl ? 'بناء المنهج الدراسي وتفاصيل التدريب' : 'Detailed Programme & Curriculum Builder'}
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {isRtl ? 'أضف المقررات، شروط الالتحاق، الأهداف الوظيفية والفرص المتاحة.' : 'Définissez la structure interne du cours : modules, objectifs, prérequis et débouchés.'}
                        </p>
                      </div>

                      {/* Tab toggles */}
                      <div className="flex bg-slate-100 p-1 rounded-xl text-[10px] font-bold uppercase tracking-wider">
                        {(['modules', 'objectives', 'requirements', 'opportunities'] as const).map(tab => (
                          <button
                            key={tab}
                            onClick={() => setCurriculumTab(tab)}
                            className={`py-1.5 px-3 rounded-lg transition-all cursor-pointer ${
                              curriculumTab === tab ? 'bg-navy text-white shadow' : 'text-slate-500 hover:text-navy'
                            }`}
                          >
                            {tab === 'modules' ? (isRtl ? 'المقررات' : 'Modules') :
                             tab === 'objectives' ? (isRtl ? 'الأهداف' : 'Objectifs') :
                             tab === 'requirements' ? (isRtl ? 'الشروط' : 'Prérequis') : (isRtl ? 'الفرص' : 'Débouchés')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Array visual managers list (Side-by-side) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* French side list */}
                      <div className="space-y-3">
                        <span className="font-bold text-navy uppercase text-[9px] tracking-widest block border-b pb-1">1. LISTE EN FRANÇAIS</span>
                        
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={newFrItem}
                            onChange={(e) => setNewFrItem(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddCurriculumItem('fr')}
                            placeholder="Saisir un nouvel élément..."
                            className="flex-grow p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                          />
                          <button 
                            onClick={() => handleAddCurriculumItem('fr')}
                            className="py-2.5 px-4 bg-navy hover:bg-gold hover:text-navy text-white font-bold rounded-xl transition-all flex items-center justify-center shrink-0 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="max-h-52 overflow-y-auto space-y-2 border p-3 rounded-xl bg-slate-50/20">
                          {((formationForm[curriculumTab] as any)?.fr || []).length === 0 ? (
                            <p className="text-center text-slate-400 py-6 italic text-[11px]">Aucun élément renseigné.</p>
                          ) : (
                            ((formationForm[curriculumTab] as any)?.fr || []).map((item: string, idx: number) => (
                              <div key={idx} className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-slate-150 gap-3 hover:shadow-sm transition-all">
                                <span className="leading-relaxed font-semibold text-slate-700">{item}</span>
                                <button 
                                  onClick={() => handleRemoveCurriculumItem('fr', idx)}
                                  className="p-1 hover:bg-rose-50 text-rose-600 rounded transition-colors shrink-0 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      {/* Arabic side list */}
                      <div className="space-y-3 text-right" style={{ direction: 'rtl' }}>
                        <span className="font-bold text-navy uppercase text-[9px] tracking-widest block border-b pb-1 text-right">2. القائمة باللغة العربية</span>
                        
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={newArItem}
                            onChange={(e) => setNewArItem(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddCurriculumItem('ar')}
                            placeholder="أدخل عنصراً جديداً..."
                            className="flex-grow p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-right" 
                          />
                          <button 
                            onClick={() => handleAddCurriculumItem('ar')}
                            className="py-2.5 px-4 bg-navy hover:bg-gold hover:text-navy text-white font-bold rounded-xl transition-all flex items-center justify-center shrink-0 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="max-h-52 overflow-y-auto space-y-2 border p-3 rounded-xl bg-slate-50/20">
                          {((formationForm[curriculumTab] as any)?.ar || []).length === 0 ? (
                            <p className="text-center text-slate-400 py-6 italic text-[11px]">لا توجد عناصر مضافة بعد.</p>
                          ) : (
                            ((formationForm[curriculumTab] as any)?.ar || []).map((item: string, idx: number) => (
                              <div key={idx} className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-slate-150 gap-3 hover:shadow-sm transition-all">
                                <span className="leading-relaxed font-semibold text-slate-700 text-right w-full">{item}</span>
                                <button 
                                  onClick={() => handleRemoveCurriculumItem('ar', idx)}
                                  className="p-1 hover:bg-rose-50 text-rose-600 rounded transition-colors shrink-0 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM SUBMIT ROW */}
                  <div className="flex items-center justify-end gap-3 border-t pt-4">
                    <button 
                      onClick={() => {
                        setFormationForm(null);
                        setEditingFormation(null);
                        setIsCreatingFormation(false);
                      }}
                      className="py-3 px-6 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer text-xs"
                    >
                      {isRtl ? 'إلغاء وتراجع' : 'Annuler'}
                    </button>
                    <button 
                      onClick={handleSaveFormation}
                      className="py-3 px-8 bg-navy hover:bg-gold hover:text-navy text-white font-bold uppercase tracking-widest rounded-xl transition-all shadow-md cursor-pointer text-xs"
                    >
                      {isRtl ? 'حفظ وتثبيت التعديل' : 'Enregistrer la Formation'}
                    </button>
                  </div>
                </div>
              ) : (
                // LIST VIEW OF FORMATIONS
                <div className="flex flex-col gap-5">
                  <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="font-semibold text-navy leading-normal">
                      {isRtl ? 'قائمة التخصصات النشطة حالياً بالمدرسة:' : 'Liste des cursus actifs dans l’académie :'}
                    </span>
                    <button 
                      onClick={() => {
                        setIsCreatingFormation(true);
                        setFormationForm(createEmptyFormation());
                      }}
                      className="py-2 px-4 bg-navy hover:bg-gold hover:text-navy text-white font-bold uppercase tracking-wider rounded-lg transition-all shadow flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{isRtl ? 'إضا� ة تخصص جديد' : 'Créer Formation'}</span>
                    </button>
                  </div>

                  <div className="flex flex-col gap-3">
                    {formations.map((f, idx) => (
                      <div key={f.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-white hover:shadow-sm transition-all gap-4">
                        <div className="flex items-center gap-3 flex-1">
                          <img src={f.image} className="w-12 h-12 object-cover rounded-lg border" alt="" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-navy text-sm font-serif leading-tight">{f.title[language]}</h4>
                              <span className={`text-[8px] px-2 py-0.5 rounded font-bold uppercase ${f.status === 'Published' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
                                {f.status}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-1 flex gap-2 font-semibold">
                              <span>{f.duration[language]}</span>
                              <span>•</span>
                              <span>{f.certification[language]}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {/* Order adjustment buttons */}
                          <button 
                            onClick={() => moveFormation(idx, 'up')}
                            disabled={idx === 0}
                            className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5 text-navy" />
                          </button>
                          <button 
                            onClick={() => moveFormation(idx, 'down')}
                            disabled={idx === formations.length - 1}
                            className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5 text-navy" />
                          </button>

                          <button 
                            onClick={() => {
                              setIsCreatingFormation(false);
                              setEditingFormation(f);
                              setFormationForm({ ...f });
                            }}
                            className="p-2 bg-slate-50 hover:bg-navy/5 text-navy rounded-lg border border-slate-200 transition-colors cursor-pointer flex items-center justify-center"
                          >
                            <Edit className="w-3.5 h-3.5 text-gold-hover" />
                          </button>
                          <button 
                            onClick={() => handleDeleteFormation(f.id)}
                            className="p-2 bg-slate-50 hover:bg-rose-50 text-rose-600 rounded-lg border border-slate-200 transition-colors cursor-pointer flex items-center justify-center"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}

            {/* MODULE 3: Pricing Management */}
            {activeModule === 'pricing' && (
              <div className="flex flex-col gap-6">
                <div className="p-4 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-900 font-medium">
                  {isRtl ? 'إدارة الأسعار والتخفيضات ومصاريف التسجيل الفندقية:' : 'Configurez les grilles de tarification, frais d’inscriptions et promotions saisonnières :'}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {formations.map((f) => {
                    const priceVal = f.price !== undefined && f.price !== null ? f.price : '';
                    const promoVal = f.promo_price || null;
                    return (
                      <div key={f.id} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-4">
                        <h4 className="font-bold text-navy text-xs uppercase tracking-wide border-b pb-2">{f.title[language]}</h4>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex flex-col gap-1">
                            <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">{isRtl ? 'السعر الأساسي (دج):' : 'Prix Normal (DA) *'}</label>
                            <input 
                              type="number" 
                              value={priceVal} 
                              onChange={(e) => handleUpdatePrice(f.id, e.target.value ? Number(e.target.value) : 0, promoVal)}
                              className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                            />
                          </div>

                          <div className="flex flex-col gap-1">
                            <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">{isRtl ? 'السعر الترويجي (دج):' : 'Prix Promotionnel (DA)'}</label>
                            <input 
                              type="number" 
                              placeholder="Aucune promo"
                              value={promoVal || ''} 
                              onChange={(e) => handleUpdatePrice(f.id, f.price !== undefined && f.price !== null ? f.price : 0, e.target.value ? Number(e.target.value) : null)}
                              className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <span className="text-[10px] text-slate-400">Installment plans active</span>
                          <span className="font-bold text-gold-hover font-mono">
                            {promoVal ? `${promoVal.toLocaleString()} DA` : (f.price ? `${f.price.toLocaleString()} DA` : (isRtl ? 'السعر عند الطلب' : 'Tarif sur demande'))}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MODULE 4: Campus & Locations Management */}
            {activeModule === 'campuses' && (
              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="font-semibold text-navy">
                    {isRtl ? 'فروع ومقرات المدرسة المتواجدة:' : 'Campus et centres de formation agréés :'}
                  </span>
                  <button className="py-2 px-4 bg-navy hover:bg-gold hover:text-navy text-white font-bold uppercase tracking-wider rounded-lg transition-all shadow flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-4 h-4" />
                    <span>{isRtl ? 'إضافة فرع جديد' : 'Nouveau Campus'}</span>
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {campuses.map((c) => (
                    <div key={c.id} className="p-5 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row justify-between gap-4 sm:items-center">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-navy text-sm font-serif leading-tight">{c.name[language]}</h4>
                          <span className={`w-2 h-2 rounded-full ${c.active ? 'bg-emerald-500 animate-pulse' : 'bg-slate-350'}`} />
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1 flex flex-col gap-1">
                          <span className="flex items-center gap-1.5"><MapPinIcon className="w-3.5 h-3.5 text-gold shrink-0" /> {c.address[language]}, {c.city[language]}</span>
                          <span className="flex items-center gap-1.5"><PhoneIcon className="w-3.5 h-3.5 text-gold shrink-0" /> {c.contact_number} | <MailIcon className="w-3.5 h-3.5 text-gold shrink-0" /> {c.email}</span>
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button className="py-1.5 px-3 rounded-lg border border-slate-200 bg-slate-50 text-[10px] font-bold text-navy hover:bg-slate-100 cursor-pointer">
                          Edit
                        </button>
                        <button 
                          onClick={() => {
                            setCampuses(prev => prev.map(item => item.id === c.id ? { ...item, active: !item.active } : item));
                          }}
                          className={`py-1.5 px-3 rounded-lg text-[10px] font-bold text-white cursor-pointer ${c.active ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                        >
                          {c.active ? 'Deactivate' : 'Activate'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODULE 5 & 6: Website Pages & Homepage Sections Editor */}
            {activeModule === 'pages' && (
              <div className="flex flex-col gap-5">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl font-medium text-navy">
                  {isRtl ? 'تعديل النصوص الكبرى للواجهة الرئيسية:' : 'Édition textuelle visuelle de la page d’accueil :'}
                </div>

                <div className="flex flex-col gap-4 font-sans text-xs">
                  {/* Hero Title */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-navy uppercase tracking-wide">Hero Section Title (FR) *</label>
                    <input 
                      type="text" 
                      value={pageBlocks.hero_headline.fr}
                      onChange={(e) => {
                        const oldState = { ...pageBlocks };
                        setPageBlocks(prev => ({ ...prev, hero_headline: { ...prev.hero_headline, fr: e.target.value } }));
                        logAction('UPDATE', 'page_blocks', 'hero_headline_fr', oldState.hero_headline, e.target.value);
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-4 rounded-xl outline-none"
                    />
                  </div>

                  {/* Hero Title AR */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-navy uppercase tracking-wide">عنوان القسم الرئيسي للبطاقة (العربية) *</label>
                    <input 
                      type="text" 
                      value={pageBlocks.hero_headline.ar}
                      onChange={(e) => {
                        const oldState = { ...pageBlocks };
                        setPageBlocks(prev => ({ ...prev, hero_headline: { ...prev.hero_headline, ar: e.target.value } }));
                        logAction('UPDATE', 'page_blocks', 'hero_headline_ar', oldState.hero_headline, e.target.value);
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-4 rounded-xl outline-none text-right"
                    />
                  </div>

                  {/* Hero Paragraph */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-navy uppercase tracking-wide">Hero Paragraph (FR) *</label>
                    <textarea 
                      value={pageBlocks.hero_paragraph.fr}
                      rows={2}
                      onChange={(e) => {
                        const oldState = { ...pageBlocks };
                        setPageBlocks(prev => ({ ...prev, hero_paragraph: { ...prev.hero_paragraph, fr: e.target.value } }));
                        logAction('UPDATE', 'page_blocks', 'hero_paragraph_fr', oldState.hero_paragraph, e.target.value);
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-4 rounded-xl outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* MODULE 7: Teachers & Staff Management */}
            {activeModule === 'staff' && (
              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="font-semibold text-navy">
                    {isRtl ? 'إدارة طاقم الأساتذة والمكونين المعتمدين:' : 'Instructeurs et enseignants qualifiés :'}
                  </span>
                  <button className="py-2 px-4 bg-navy hover:bg-gold hover:text-navy text-white font-bold uppercase tracking-wider rounded-lg transition-all shadow flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-4 h-4" />
                    <span>{isRtl ? 'إضافة مدرس جديد' : 'Nouveau Staff'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {staff.map((s) => (
                    <div key={s.id} className="p-4 rounded-2xl border border-slate-200 bg-white flex gap-3">
                      <img src={s.image_url} className="w-14 h-14 object-cover rounded-full border shrink-0" alt="" />
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-navy text-sm font-serif truncate">{s.full_name}</h4>
                          <span className="text-[8px] bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded font-bold">{s.status}</span>
                        </div>
                        <p className="font-bold text-gold-hover text-[10px] mt-0.5 truncate">{s.position[language]}</p>
                        <p className="text-[10px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">{s.bio[language]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODULE 8: Testimonials Management */}
            {activeModule === 'testimonials' && (
              <div className="flex flex-col gap-5">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl font-medium text-navy">
                  {isRtl ? 'آراء ومراجعات الطلاب وطلبات الموافقة للنشر:' : 'Modération et approbation des avis étudiants avant publication :'}
                </div>

                <div className="flex flex-col gap-3">
                  {testimonials.map((t) => (
                    <div key={t.id} className="p-4 rounded-2xl border border-slate-200 bg-white flex gap-4 items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={t.student_image} className="w-10 h-10 object-cover rounded-full border" alt="" />
                        <div>
                          <h4 className="font-bold text-navy text-xs">{t.student_name}</h4>
                          <p className="text-[10px] text-slate-400 line-clamp-1 max-w-sm mt-0.5">"{t.testimonial_text[language]}"</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-gold font-bold">★ {t.rating}.0</span>
                        
                        <button
                          onClick={() => {
                            const oldState = [...testimonials];
                            const updated = testimonials.map(item => item.id === t.id ? { ...item, approved: !item.approved } : item);
                            setTestimonials(updated);
                            logAction('UPDATE', 'cms_testimonials', t.id, oldState, updated);
                          }}
                          className={`py-1.5 px-3 rounded-lg text-[10px] font-bold text-white cursor-pointer ${t.approved ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-amber-600 hover:bg-amber-700'}`}
                        >
                          {t.approved ? 'Approved' : 'Approve'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODULE 9: Media Library */}
            {activeModule === 'media' && (
              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="font-semibold text-navy leading-normal">
                    {isRtl ? 'مكتبة الملفات والوسائط والصور المرفوعة:' : 'Médiathèque centrale des fichiers et bannières du site :'}
                  </span>
                  
                  {/* Media file uploader input */}
                  <label className="py-2 px-4 bg-navy hover:bg-gold hover:text-navy text-white font-bold uppercase tracking-wider rounded-lg transition-all shadow flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>{isRtl ? 'تحميل صور جديدة' : 'Uploader Image'}</span>
                    <input 
                      ref={fileInputRef}
                      type="file" 
                      accept="image/*"
                      onChange={handleMediaUpload}
                      className="hidden" 
                    />
                  </label>
                </div>

                {uploadingMediaKey && (
                  <div className="bg-gold/5 border border-gold/25 p-4 rounded-xl flex flex-col gap-2">
                    <div className="flex justify-between font-bold text-navy">
                      <span>Uploading: {uploadingMediaKey}</span>
                      <span>{mediaUploadProgress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gold h-full rounded-full" style={{ width: `${mediaUploadProgress}%` }} />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {mediaLibrary.map((item) => (
                    <div key={item.id} className="group rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 hover:shadow transition-all relative">
                      <img src={item.url} className="w-full h-24 object-cover" alt="" />
                      <div className="p-2 font-mono text-[9px] text-slate-500 bg-white">
                        <p className="truncate font-bold text-navy" title={item.name}>{item.name}</p>
                        <p className="mt-0.5">{item.size}</p>
                      </div>
                      
                      {/* Hover Overlay Delete */}
                      <button 
                        onClick={() => {
                          if (confirm(isRtl ? 'حذف هذا الملف نهائياً؟' : 'Supprimer ce fichier ?')) {
                            const oldState = [...mediaLibrary];
                            const nextMedia = mediaLibrary.filter(m => m.id !== item.id);
                            setMediaLibrary(nextMedia);
                            logAction('DELETE', 'cms_media_library', item.id, oldState, nextMedia);
                          }
                        }}
                        className="absolute top-2 right-2 p-1.5 bg-white/95 text-rose-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow border border-slate-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODULE 10: SEO Management */}
            {activeModule === 'seo' && (
              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="font-semibold text-navy leading-normal">
                    {isRtl ? 'تسيير الكلمات الدلالية وميتا السيو SEO لكل صفحة:' : 'Optimisation SEO et Meta-Tags pour l’indexation Google :'}
                  </span>
                  
                  <button 
                    onClick={() => {
                      alert(isRtl ? "تم تحديث وإنشاء خريطة الموقع XML بنجاح !" : "Sitemap XML généré avec succès à la racine !");
                    }}
                    className="py-2 px-4 bg-navy hover:bg-gold hover:text-navy text-white font-bold uppercase tracking-wider rounded-lg transition-all shadow flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileCode2Icon className="w-4 h-4" />
                    <span>{isRtl ? 'توليد خريطة الموقع XML' : 'Générer Sitemap'}</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {Object.keys(seoMetadata).map((key) => {
                    const seo = seoMetadata[key];
                    return (
                      <div key={key} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
                        <div className="flex justify-between border-b pb-2">
                          <span className="font-bold text-navy text-xs uppercase tracking-wider">PAGE: {key.toUpperCase()}</span>
                          <span className="text-[10px] text-slate-400 font-mono">Slug: /{seo.url_slug}</span>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">Meta Title *</label>
                          <input 
                            type="text" 
                            value={seo.meta_title} 
                            onChange={(e) => {
                              const oldState = { ...seoMetadata };
                              const updated = { ...seoMetadata, [key]: { ...seo, meta_title: e.target.value } };
                              setSeoMetadata(updated);
                              logAction('UPDATE', 'cms_seo_metadata', key, oldState, updated);
                            }}
                            className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">Meta Description *</label>
                          <textarea 
                            value={seo.meta_description} 
                            rows={2}
                            onChange={(e) => {
                              const oldState = { ...seoMetadata };
                              const updated = { ...seoMetadata, [key]: { ...seo, meta_description: e.target.value } };
                              setSeoMetadata(updated);
                              logAction('UPDATE', 'cms_seo_metadata', key, oldState, updated);
                            }}
                            className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MODULE 11: Change Tracking & Audit Logs */}
            {activeModule === 'audit' && (
              <div className="flex flex-col gap-5">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl font-medium text-navy">
                  {isRtl ? 'سجل العمليات الإدارية الكامل لتتبع التغييرات والتراجع:' : 'Journal d’Audit et Historique des actions administratives (Rollback) :'}
                </div>

                <div className="flex flex-col gap-3 font-sans text-xs">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 font-bold">
                          <span className={`text-[9px] px-2 py-0.5 rounded uppercase ${
                            log.action_type === 'INSERT' ? 'bg-emerald-50 text-emerald-800' :
                            log.action_type === 'UPDATE' ? 'bg-blue-50 text-blue-800' :
                            log.action_type === 'RESTORE' ? 'bg-purple-50 text-purple-800' : 'bg-rose-50 text-rose-800'
                          }`}>
                            {log.action_type}
                          </span>
                          <span className="text-navy">{log.target_table} • {log.record_id}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {new Date(log.timestamp).toLocaleString('fr-FR')}
                        </span>
                      </div>

                      <div className="bg-slate-50 p-2.5 rounded-lg font-mono text-[9px] text-slate-600 max-h-24 overflow-y-auto">
                        <p className="font-bold text-slate-400"># values altered:</p>
                        <pre className="mt-1 leading-normal whitespace-pre-wrap">{JSON.stringify(log.new_value, null, 2)}</pre>
                      </div>

                      {(log.action_type === 'UPDATE' || log.action_type === 'RESTORE') && (
                        <button
                          onClick={() => handleRollback(log)}
                          className="w-fit py-1.5 px-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg text-[9px] uppercase tracking-wider cursor-pointer shadow-sm transition-all"
                        >
                          Restaurer / Rollback Version
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODULE 13: Formation Media & Videos */}
            {activeModule === 'videos' && (
              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="font-semibold text-navy leading-normal">
                    {isRtl ? 'مقاطع الفيديو الترويجية والتعليمية للتخصصات:' : 'Vidéos de présentation et playlist des formations :'}
                  </span>
                  
                  <button className="py-2 px-4 bg-navy hover:bg-gold hover:text-navy text-white font-bold uppercase tracking-wider rounded-lg transition-all shadow flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-4 h-4" />
                    <span>{isRtl ? 'إضافة فيديو جديد' : 'Ajouter Vidéo'}</span>
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {videos.map((vid) => {
                    const formationObj = formations.find(f => f.id === vid.formation_id);
                    return (
                      <div key={vid.id} className="p-4 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row gap-4 items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="relative shrink-0 w-16 h-12 rounded-lg overflow-hidden border">
                            <img src={vid.thumbnail_url} className="w-full h-full object-cover" alt="" />
                            <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                              <Play className="w-4 h-4 text-white fill-white shrink-0" />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-navy text-xs truncate max-w-xs">{vid.title}</h4>
                              {vid.is_featured && (
                                <span className="text-[8px] bg-gold/10 text-gold-hover px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">FEATURED</span>
                              )}
                            </div>
                            <p className="text-[9px] text-slate-400 mt-1 uppercase font-bold tracking-wider">{formationObj?.title[language] || vid.formation_id}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[10px] text-slate-400">{vid.duration}</span>
                          <span className="text-[9px] bg-navy/5 text-navy px-2 py-0.5 rounded font-bold uppercase tracking-wider">{vid.video_type}</span>
                          
                          <button className="p-2 border border-slate-200 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
                            <Edit className="w-3.5 h-3.5 text-gold-hover" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* 3. Live Visual Page Preview Panel Sidebar */}
        <AnimatePresence>
          {livePreviewEnabled && (
            <motion.div
              initial={{ opacity: 0, x: isRtl ? -200 : 200, width: 0 }}
              animate={{ opacity: 1, x: 0, width: '380px' }}
              exit={{ opacity: 0, x: isRtl ? -200 : 200, width: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="bg-white rounded-2xl border border-slate-200/60 shadow-sm shrink-0 overflow-hidden flex flex-col"
            >
              <div className="bg-navy p-4 text-white flex items-center justify-between">
                <h3 className="font-serif font-bold text-xs flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gold shrink-0" />
                  <span>{isRtl ? 'المعاينة البصرية المباشرة' : 'Live Visual Preview'}</span>
                </h3>
                <span className="text-[9px] bg-emerald-500 text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">LIVE</span>
              </div>

              <div className="flex-1 p-5 overflow-y-auto bg-slate-50 flex flex-col gap-4 font-sans text-xs">
                
                {/* Simulated Hero Section Banner Block */}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col gap-3 text-center items-center">
                  <span className="text-[8px] bg-gold/10 text-gold-hover px-2 py-0.5 rounded font-bold uppercase">PREVIEW BLOCK : HERO</span>
                  <h1 className="text-sm font-serif font-bold text-navy leading-snug">
                    {pageBlocks.hero_headline[language]}
                  </h1>
                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    {pageBlocks.hero_paragraph[language]}
                  </p>
                  <button className="py-2 px-4 bg-navy text-white text-[10px] font-bold uppercase rounded-lg shadow-sm mt-1">
                    {pageBlocks.hero_btn_text[language] || 'Inscrire'}
                  </button>
                </div>

                {/* Simulated Course Highlights Bento Card list */}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col gap-3">
                  <span className="text-[8px] bg-gold/10 text-gold-hover px-2 py-0.5 rounded font-bold uppercase self-center">PREVIEW BLOCK : COURSES</span>
                  
                  <div className="flex flex-col gap-2 mt-2">
                    {formations.slice(0, 3).map((f) => (
                      <div key={f.id} className="p-3 bg-slate-50 rounded-lg border border-slate-150 flex gap-2.5 items-center">
                        <img src={f.image} className="w-10 h-10 object-cover rounded border" alt="" />
                        <div>
                          <h4 className="font-bold text-navy text-[11px] leading-tight">{f.title[language]}</h4>
                          <p className="text-[9px] text-gold-hover font-bold font-mono mt-0.5">{f.price ? `${f.price.toLocaleString()} DA` : 'Contactez nous'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Video Featured block */}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col gap-3">
                  <span className="text-[8px] bg-gold/10 text-gold-hover px-2 py-0.5 rounded font-bold uppercase self-center">PREVIEW BLOCK : VIDEOS</span>
                  <div className="relative w-full h-32 rounded-lg overflow-hidden border">
                    <img src={videos[0]?.thumbnail_url || 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800'} className="w-full h-full object-cover" alt="" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-10 h-10 bg-white/95 rounded-full flex items-center justify-center shadow-md">
                        <Play className="w-4 h-4 text-gold fill-gold shrink-0 ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <h4 className="font-bold text-navy text-[10px] text-center leading-tight mt-1">{videos[0]?.title}</h4>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

// Simple legacy wrapper icons since the main Lucide set handles matching
function BookOpenIcon(props: any) { return <BookOpen className={props.className} />; }
function DollarSignIcon(props: any) { return <DollarSign className={props.className} />; }
function LandmarkIcon(props: any) { return <Landmark className={props.className} />; }
function GlobeIcon(props: any) { return <Globe className={props.className} />; }
function LayersIcon(props: any) { return <Layers className={props.className} />; }
function UserIcon(props: any) { return <User className={props.className} />; }
function HeartIcon(props: any) { return <Heart className={props.className} />; }
function ImageIcon(props: any) { return <Image className={props.className} />; }
function FileCode2Icon(props: any) { return <FileCode2 className={props.className} />; }
function VideoIcon(props: any) { return <Video className={props.className} />; }
function HistoryIcon(props: any) { return <History className={props.className} />; }
function MapPinIcon(props: any) { return <MapPin className={props.className} />; }
function PhoneIcon(props: any) { return <Phone className={props.className} />; }
function MailIcon(props: any) { return <Mail className={props.className} />; }
