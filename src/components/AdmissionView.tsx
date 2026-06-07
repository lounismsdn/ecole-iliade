import React, { useState } from 'react';
import { Language, Formation } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { getSupabase } from '../lib/supabase';

import { 
  Check, Upload, FileText, CheckCircle2, MessageSquare, 
  AlertCircle, Trash2, ArrowLeft, ArrowRight, Printer, 
  Download, Calendar, Award, Phone, ShieldCheck, Mail
} from 'lucide-react';

interface AdmissionViewProps {
  language: Language;
  selectedFormationId: string | null;
  setSelectedFormationId: (id: string | null) => void;
  formations: Formation[];
}

interface DocUpload {
  name: string;
  size: string;
  status: 'idle' | 'uploading' | 'completed';
  progress: number;
}

type DocKey = 'cni' | 'photo' | 'scolarite' | 'naissance' | 'medical';

export default function AdmissionView({ 
  language,
  selectedFormationId,
  setSelectedFormationId,
  formations
}: AdmissionViewProps) {
  const isRtl = language === 'ar';

  // Lock in formation if clicked to register directly
  const [selectedFormation, setSelectedFormation] = useState<string>(() => {
    return selectedFormationId || formations[0].id;
  });

  const [currentStep, setCurrentStep] = useState<number>(() => {
    return selectedFormationId ? 2 : 1;
  });

  const totalSteps = 5;

  // Form states initialized
  const [fullName, setFullName] = useState<string>('');
  const [birthDate, setBirthDate] = useState<string>('');
  const [tel, setTel] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [educationLevel, setEducationLevel] = useState<string>('moyen');

  // Dynamic Unique Registration ID generated once
  const [registrationId] = useState<string>(() => {
    return `ILIADE-2025-${Math.floor(10000 + Math.random() * 90000)}`;
  });

  // Simulated multi-file upload state
  const [uploadedFiles, setUploadedFiles] = useState<Record<DocKey, DocUpload | null>>({
    cni: null,
    photo: null,
    scolarite: null,
    naissance: null,
    medical: null
  });

  const [validationError, setValidationError] = useState<string>('');

  const docLabels: Record<DocKey, { title: { fr: string; ar: string }; subtitle: { fr: string; ar: string }; required: boolean }> = {
    cni: {
      title: { fr: "Carte d'Identité Nationale (CNI)", ar: "بطاقة التعريف الوطنية" },
      subtitle: { fr: "Image ou PDF (Recto/Verso)", ar: "صورة أو ملف PDF للوجهين" },
      required: true
    },
    photo: {
      title: { fr: "Photo d'Identité", ar: "صورة شخصية حديثة" },
      subtitle: { fr: "Image claire de face (fond blanc)", ar: "صورة واضحة بخلفية بيضاء" },
      required: true
    },
    scolarite: {
      title: { fr: "Certificat de Scolarité", ar: "الشهادة المدرسية" },
      subtitle: { fr: "Justificatif de niveau d'étude", ar: "مبرر للمستوى الدراسي الأخير" },
      required: false
    },
    naissance: {
      title: { fr: "Extrait de Naissance (12)", ar: "شهادة ميلاد رقم 12" },
      subtitle: { fr: "Document officiel d'état civil", ar: "وثيقة الحالة المدنية الرسمية" },
      required: false
    },
    medical: {
      title: { fr: "Certificat Médical", ar: "شهادة طبية عامة" },
      subtitle: { fr: "Aptitude générale de travail", ar: "شهادة تثبت الأهلية العامة للعمل" },
      required: false
    }
  };

  const educationLevels = [
    { id: 'moyen', label: { fr: 'Moyen (B.E.M)', ar: 'التعليم المتوسط' } },
    { id: 'secondaire', label: { fr: 'Secondaire (Lycée)', ar: 'التعليم الثانوي' } },
    { id: 'terminal', label: { fr: 'Terminal', ar: 'النهائي الثالثة ثانوي' } },
    { id: 'bac', label: { fr: 'Bachelier (BAC)', ar: 'حاصل على شهادة البكالوريا' } },
    { id: 'universitaire', label: { fr: 'Universitaire', ar: 'دراسات جامعية' } }
  ];

  const submitRegistration = async () => {
    const defaultPrice = selectedFormationObj?.price !== undefined && selectedFormationObj?.price !== null ? selectedFormationObj.price : 45000;
    
    // Construct local student state structure
    const newStudent = {
      id: registrationId,
      fullName: fullName,
      phone: tel,
      email: email,
      birthDate: birthDate,
      selectedCourseId: selectedFormation,
      registrationType: 'online' as const,
      status: 'pending' as const,
      docs: {
        birthCert: uploadedFiles.naissance?.status === 'completed',
        schoolCert: uploadedFiles.scolarite?.status === 'completed',
        idCopy: uploadedFiles.cni?.status === 'completed',
        medicalCert: uploadedFiles.medical?.status === 'completed',
        photos: uploadedFiles.photo?.status === 'completed',
      },
      totalDue: defaultPrice,
      totalPaid: 0,
      payments: [],
      createdAt: new Date().toISOString()
    };

    // Save to local storage first (merging with existing array if it exists)
    try {
      const saved = localStorage.getItem('iliade_students');
      const existing = saved ? JSON.parse(saved) : [];
      if (!existing.some((s: any) => s.id === newStudent.id)) {
        localStorage.setItem('iliade_students', JSON.stringify([newStudent, ...existing]));
      }
    } catch (e) {
      console.error('Failed to save registration to localStorage', e);
    }

    // Save to Supabase
    const supabase = getSupabase();
    if (supabase) {
      try {
        const { error: regError } = await supabase.from('registrations').insert({
          id: newStudent.id,
          full_name: newStudent.fullName,
          phone: newStudent.phone,
          email: newStudent.email,
          selected_course_id: newStudent.selectedCourseId,
          birthdate: newStudent.birthDate,
          registration_type: 'online',
          status: newStudent.status,
          has_birth_cert: newStudent.docs.birthCert,
          has_school_cert: newStudent.docs.schoolCert,
          has_id_copy: newStudent.docs.idCopy,
          has_medical_certs: newStudent.docs.medicalCert,
          has_police_clearance: false,
          has_residence_cert: false,
          created_at: newStudent.createdAt
        });

        if (regError) throw regError;

        const { error: billError } = await supabase.from('billing_ledgers').insert({
          registration_id: newStudent.id,
          total_due: newStudent.totalDue,
          total_paid: newStudent.totalPaid,
          registration_fee_paid: false,
          tranche_1_paid: false,
          tranche_2_paid: false,
          tranche_3_paid: false,
          payment_method: null,
          last_updated: new Date().toISOString()
        });

        if (billError) throw billError;
        console.log('Registration successfully saved to Supabase');
      } catch (err: any) {
        console.error('Error saving registration to Supabase:', err.message);
      }
    }
  };

  const handleNextStep = () => {
    setValidationError('');
    if (currentStep === 1) {
      if (!selectedFormation) {
        setValidationError(isRtl ? 'يرجى اختيار التكوين أو الدورة أولاً.' : 'Veuillez sélectionner une formation.');
        return;
      }
    }
    if (currentStep === 2) {
      if (fullName.trim() === '' || birthDate === '' || tel.trim() === '') {
        setValidationError(isRtl 
          ? 'يرجى ملء جميع الحقول المطلوبة (الاسم الكامل، تاريخ الميلاد، رقم الهاتف للتواصل).' 
          : 'Veuillez remplir les champs obligatoires (Nom complet, date de naissance, téléphone).');
        return;
      }
    }
    if (currentStep === 4) {
      const hasCNI = uploadedFiles.cni && uploadedFiles.cni.status === 'completed';
      const hasPhoto = uploadedFiles.photo && uploadedFiles.photo.status === 'completed';
      
      if (!hasCNI || !hasPhoto) {
        setValidationError(isRtl
          ? 'يرجى تحميل بطاقة التعريف الوطنية والصورة الشخصية إجبارياً للمتابعة.'
          : 'Veuillez téléverser obligatoirement votre CNI et votre Photo d’identité pour continuer.');
        return;
      }
      submitRegistration();
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (selectedFormationId && currentStep === 2) {
      return;
    }
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const processSimulatedFile = (file: File, key: DocKey) => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'pdf' && ext !== 'png' && ext !== 'jpg' && ext !== 'jpeg') {
      alert(isRtl 
        ? 'نقبل فقط صيغ PDF, JPG, PNG.' 
        : 'Format non supporté. Seuls PDF, JPG, PNG sont autorisés.');
      return;
    }

    setUploadedFiles(prev => ({
      ...prev,
      [key]: {
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
        status: 'uploading',
        progress: 10
      }
    }));

    let progress = 10;
    const interval = setInterval(() => {
      progress += 30;
      if (progress >= 100) {
        clearInterval(interval);
        setUploadedFiles(prev => ({
          ...prev,
          [key]: {
            name: file.name,
            size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
            status: 'completed',
            progress: 100
          }
        }));
      } else {
        setUploadedFiles(prev => {
          if (!prev[key]) return prev;
          return {
            ...prev,
            [key]: {
              ...prev[key]!,
              progress: progress
            }
          };
        });
      }
    }, 300);
  };

  const selectedFormationObj = formations.find(f => f.id === selectedFormation);

  // Download printable reservation receipt voucher (Self-contained printable HTML in new window/tab)
  const printReceiptSlip = () => {
    const courseTitle = selectedFormationObj?.title[language] || '';
    const dateStr = new Date().toLocaleDateString('fr-FR');
    const levelLabel = educationLevels.find(l => l.id === educationLevel)?.label[language] || '';

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert(isRtl ? 'يرجى السماح بالنوافذ المنبثقة لطباعة الوصل.' : 'Veuillez autoriser les popups pour imprimer.');
      return;
    }

    const content = `
      <!DOCTYPE html>
      <html lang="${language}">
      <head>
        <meta charset="UTF-8">
        <title>École ILIADE - Récépissé de Pré-inscription</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #fff; color: #0f172a; padding: 40px; margin: 0; direction: ${isRtl ? 'rtl' : 'ltr'}; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px double #064e3b; padding-bottom: 20px; margin-bottom: 30px; }
          .logo { font-size: 24px; font-weight: bold; color: #064e3b; }
          .subtitle { font-size: 11px; color: #b45309; text-transform: uppercase; font-weight: bold; letter-spacing: 1px; }
          .id-badge { background: #f8fafc; border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; text-align: center; }
          .id-num { font-family: monospace; font-size: 18px; font-weight: bold; color: #064e3b; margin-top: 5px; }
          .title { text-align: center; font-size: 22px; font-weight: bold; margin: 20px 0; color: #064e3b; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; }
          .info-table { width: 100%; border-collapse: collapse; margin: 25px 0; }
          .info-table td { padding: 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
          .info-table td.label { font-weight: bold; color: #475569; width: 35%; }
          .section-title { font-size: 14px; font-weight: bold; color: #064e3b; background: #f8fafc; padding: 8px 12px; border-radius: 4px; margin-top: 25px; }
          .checklist { margin: 15px 0; font-size: 13px; line-height: 1.8; list-style: none; padding: 0; }
          .checklist li { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
          .checkbox { width: 14px; height: 14px; border: 1.5px solid #475569; display: inline-block; border-radius: 2px; }
          .footer { text-align: center; border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 11px; color: #64748b; margin-top: 40px; line-height: 1.6; }
          .stamp-box { display: flex; justify-content: space-between; align-items: center; margin-top: 40px; }
          .stamp { border: 2px dashed #b45309; color: #b45309; padding: 15px 30px; font-weight: bold; text-transform: uppercase; transform: rotate(-5deg); border-radius: 8px; font-size: 12px; }
          @media print { .no-print { display: none; } }
          .btn-print { background: #064e3b; color: white; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer; }
        </style>
      </head>
      <body>
        <div class="no-print" style="margin-bottom: 20px; text-align: right;">
          <button class="btn-print" onclick="window.print()">${isRtl ? 'طباعة الوصل الفورية' : 'Imprimer le Document / Save to PDF'}</button>
        </div>

        <div class="header">
          <div>
            <div class="logo">ÉCOLE ILIADE</div>
            <div class="subtitle">Arts Culinaires, Pâtisserie & Métiers Hôteliers</div>
            <div style="font-size: 11px; color: #475569; margin-top: 5px;">Campus NUMIDIA, Rue MAHFOUDI Fatah, EDIMCO, Béjaïa</div>
          </div>
          <div class="id-badge">
            <div style="font-size: 10px; uppercase; font-weight: bold; color: #64748b;">${isRtl ? 'رقم ملف التسجيل الأولي' : 'ID DE PRÉ-INSCRIPTION'}</div>
            <div class="id-num">${registrationId}</div>
          </div>
        </div>

        <div class="title">${isRtl ? 'وصل تأكيد طلب التسجيل الأولي' : 'Récépissé Officiel de Pré-inscription'}</div>

        <table class="info-table">
          <tr>
            <td class="label">${isRtl ? 'اسم الطالب الكامل:' : 'Nom et Prénom du Candidat :'}</td>
            <td style="font-weight: bold; font-size: 16px;">${fullName}</td>
          </tr>
          <tr>
            <td class="label">${isRtl ? 'تاريخ الميلاد:' : 'Date de Naissance :'}</td>
            <td>${birthDate}</td>
          </tr>
          <tr>
            <td class="label">${isRtl ? 'رقم الهاتف المعتمد:' : 'Numéro de Téléphone :'}</td>
            <td style="font-family: monospace;">${tel}</td>
          </tr>
          <tr>
            <td class="label">${isRtl ? 'المعدل التعليمي:' : 'Niveau de Scolarité :'}</td>
            <td>${levelLabel}</td>
          </tr>
          <tr>
            <td class="label">${isRtl ? 'التخصص المطلوب:' : 'Spécialité / Formation Choisie :'}</td>
            <td style="font-weight: bold; color: #064e3b; font-size: 15px;">${courseTitle}</td>
          </tr>
          <tr>
            <td class="label">${isRtl ? 'حقوق التسجيل المبدئية:' : 'Frais de Dossier d’Inscription :'}</td>
            <td style="font-weight: bold; color: #b45309;">2,000 DA (${isRtl ? 'تدفع حضورياً بالمدرسة أو CCP' : 'Règlement à la validation'})</td>
          </tr>
        </table>

        <div class="section-title">${isRtl ? 'الملف الإداري الورقي المطلوب تقديمه للمكتب:' : 'Checklist du Dossier Constitutionnel à Déposer'}</div>
        <p style="font-size: 12px; color: #475569; margin: 10px 0;">${isRtl ? 'يرجى مرافقة هذا الوصل مع المستندات التالية إلى مدرستنا في بجاية NUMIDIA لتأكيد التسجيل النهائي وحجز مكانك:' : 'Veuillez vous présenter au secrétariat muni de ce récépissé de pré-inscription et des pièces constitutives suivantes :'}</p>
        <ul class="checklist">
          <li><span class="checkbox"></span> <span><strong>02 ${isRtl ? 'شهادة الميلاد' : 'Extraits de naissance'}</strong></span></li>
          <li><span class="checkbox"></span> <span><strong>02 ${isRtl ? 'شهادة مدرسية' : 'Certificats de scolarité'}</strong></span></li>
          <li><span class="checkbox"></span> <span><strong>01 ${isRtl ? 'نسخة من بطاقة التعريف الوطنية' : 'Photocopie de la Carte d’Identité Nationale'}</strong></span></li>
          <li><span class="checkbox"></span> <span><strong>01 ${isRtl ? 'نسخة من سجل السوابق العدلية' : 'Casier judiciaire'}</strong></span></li>
          <li><span class="checkbox"></span> <span><strong>01 ${isRtl ? 'شهادة طبية (العام - الصدري)' : 'Certificats médicaux (générale et phtisiologie)'}</strong></span></li>
          <li><span class="checkbox"></span> <span><strong>01 ${isRtl ? 'بطاقة الإقامة' : 'Certificat de résidence'}</strong></span></li>
          <li><span class="checkbox"></span> <span><strong>04 ${isRtl ? 'صور شمسية (لباس كلاسيكي)' : 'Photos d’identité (Tenue classique)'}</strong></span></li>
        </ul>

        <div class="stamp-box">
          <div style="font-size: 12px; color: #475569;">
            <strong>${isRtl ? 'تاريخ تقديم الطلب الكلي:' : 'Saisi le :'}</strong> ${dateStr}<br>
            <strong>Téléphone Bureau :</strong> 0542 890703 | 0697 648980
          </div>
          <div class="stamp">
            École ILIADE<br>
            Services Académiques<br>
            Béjaïa Edimco
          </div>
        </div>

        <div class="footer">
          École ILIADE de Formation Professionnelle Agréée par l'État.<br>
          Résidence NUMIDIA, Rue MAHFOUDI Fatah, EDIMCO, Béjaïa, Algérie. <br>
          Téléphones d’inscription : 0542 890703 | 0797 448686. Email: contact@ecoleiliade.com
        </div>
      </body>
      </html>
    `;
    printWindow.document.write(content);
    printWindow.document.close();
  };

  const handleWhatsAppTrigger = () => {
    const isAr = language === 'ar';
    const courseTitle = selectedFormationObj?.title[language] || '';
    const message = isAr 
      ? `مرحباً مدرسة إيلياد (بجاية)، قمت بالتسجيل الأولي بنجاح في تكوين: ${courseTitle}. رقم ملفي هو: ${registrationId}. اسمي: ${fullName}. رقم الهاتف: ${tel}.`
      : `Bonjour École ILIADE Béjaïa, je viens de finaliser mon inscription préliminaire pour la formation : ${courseTitle}. Mon ID dossier est : ${registrationId}. Nom complet : ${fullName}. Tél: ${tel}.`;
    
    // Official School mobile WhatsApp proxy
    const waUrl = `https://wa.me/213542890703?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div id="admission-portal" className="pt-24 pb-16 md:pt-32 md:pb-24 animate-fade-in font-sans text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] bg-navy/5 text-navy font-bold uppercase tracking-widest px-3.5 py-1 rounded-full border border-navy/10">
            {isRtl ? 'بوابة التسجيل وتسليم الملفات' : 'INSCRIPTION ACADÉMIQUE EN LIGNE'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-navy mt-3">
            {isRtl ? 'طلب التسجيل الأولي والمستندات' : 'Admission & Pré-inscription'}
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto my-3 rounded-full"></div>
          <p className="text-xs sm:text-sm text-slate">
            {isRtl 
              ? 'يرجى ملء الاستمارة بدقة للحصول على وصل التسجيل الرسمي الخاص بك والملف الدراسي المطلوب في مكتب بجاية NUMIDIA.' 
              : 'Commencez vos études de gastronomie et de service. Renseignez le formulaire pour générer votre convocation.'}
          </p>
        </div>

        {/* Wizard Panel wrapper */}
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
          
          {/* Step visual markers progress */}
          <div className="bg-navy p-6 text-white">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold">
                {isRtl ? `الخطوة ${currentStep} من ${totalSteps}` : `Étape ${currentStep} sur ${totalSteps}`}
              </span>
              <span className="text-xs text-white/70 font-semibold uppercase tracking-wider">
                {currentStep === 1 && (isRtl ? 'اختيار التخصص' : 'Spécialité')}
                {currentStep === 2 && (isRtl ? 'المعلومات الشخصية' : 'Identité')}
                {currentStep === 3 && (isRtl ? 'المستوى التعليمي' : 'Scolarité')}
                {currentStep === 4 && (isRtl ? 'الملف الإثباتي' : 'Justificatif')}
                {currentStep === 5 && (isRtl ? 'تأكيد وتحميل الوصل' : 'Confirmation & Reçu')}
              </span>
            </div>
            
            <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
              <div 
                className="bg-gold h-full rounded-full transition-all duration-300" 
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-4 sm:p-8 md:p-12 font-sans text-xs">
            
            {validationError && (
              <div id="validation-alert" className="mb-6 p-4 bg-red-50 border-r-4 border-red-500 text-red-800 rounded-xl flex items-start gap-2.5 animate-fade-in">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <p className="font-semibold">{validationError}</p>
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: isRtl ? -15 : 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isRtl ? 15 : -15 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
              >
                {/* STEP 1: Speciality choose */}
                {currentStep === 1 && (
                  <div id="step-1-content" className="flex flex-col gap-4">
                    <h3 className="text-base font-bold font-serif text-navy uppercase tracking-wider">
                      {isRtl ? '1. حدد الدورة أو التخصص المطلوب دراسته:' : '1. Sélectionnez le cursus professionnel choisi :'}
                    </h3>
                    
                    <div className="flex flex-col gap-3 mt-2">
                      {formations.map((form) => (
                        <label 
                          key={form.id} 
                          className={`flex items-center gap-3.5 p-4 rounded-xl border transition-all cursor-pointer ${
                            selectedFormation === form.id 
                              ? 'border-gold bg-gold/5 shadow-sm' 
                              : 'border-slate-200 hover:border-slate-350 bg-slate-50/50'
                          }`}
                        >
                          <input 
                            type="radio" 
                            name="admission-formation-radio"
                            value={form.id}
                            checked={selectedFormation === form.id}
                            onChange={() => setSelectedFormation(form.id)}
                            className="text-gold focus:ring-transparent border-slate-300 w-4 h-4"
                          />
                          <div className="flex-1">
                            <p className="text-xs sm:text-sm font-bold text-navy font-serif leading-tight">{form.title[language]}</p>
                            <p className="text-[10px] text-slate-500 mt-1 flex gap-2 font-sans">
                              <span>{isRtl ? 'الشهادة المعتمدة:' : 'Certification :'} <strong>{form.certification[language]}</strong></span>
                              <span>|</span>
                              <span>{isRtl ? 'المدة الزمنية:' : 'Durée :'} <strong>{form.duration[language]}</strong></span>
                            </p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: Identity / Personal details */}
                {currentStep === 2 && (
                  <div id="step-2-content" className="flex flex-col gap-4 text-xs font-sans">
                    <h3 className="text-base font-bold font-serif text-navy uppercase tracking-wider">
                      {isRtl ? '2. المعلومات الشخصية وقنوات التواصل المباشرة:' : '2. Renseignez vos coordonnées de base :'}
                    </h3>

                    <div className="grid grid-cols-1 gap-4 mt-2">
                      <div className="flex flex-col gap-1.5">
                        <label className="font-bold text-navy uppercase tracking-wide">
                          {isRtl ? 'الاسم واللقب بالكامل (كما في بطاقة الهوية) *' : 'Nom et Prénom Complet *'}
                        </label>
                        <input 
                          type="text" 
                          placeholder="e.g. Karim Benali"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-3 px-4 rounded-xl outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-bold text-navy uppercase tracking-wide">
                          {isRtl ? 'تاريخ الميلاد الكلي *' : 'Date de Naissance d’Origine *'}
                        </label>
                        <input 
                          type="date" 
                          value={birthDate}
                          onChange={(e) => setBirthDate(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-3 px-4 rounded-xl outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-bold text-navy uppercase tracking-wide">
                          {isRtl ? 'رقم الهاتف المعبأ للتواصل والمتابعة الإدارية *' : 'Numéro de Téléphone Mobile (WhatsApp de préférence) *'}
                        </label>
                        <input 
                          type="tel" 
                          placeholder="e.g. 0542 89 07 03"
                          value={tel}
                          onChange={(e) => setTel(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-3 px-4 rounded-xl outline-none text-left"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-bold text-navy uppercase tracking-wide">
                          {isRtl ? 'البريد الإلكتروني لتلقي إشعارات الحرم المدرسي' : 'Adresse de Courrier Électronique (Optionnel)'}
                        </label>
                        <input 
                          type="email" 
                          placeholder="karim@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-3 px-4 rounded-xl outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: Educational Level */}
                {currentStep === 3 && (
                  <div id="step-3-content" className="flex flex-col gap-4">
                    <h3 className="text-base font-bold font-serif text-navy uppercase tracking-wider">
                      {isRtl ? '3. حدد مستوى دراستك أو شهادتك الحالية لتوجيه ملفك:' : '3. Indiquez votre dernier niveau de scolarité atteint :'}
                    </h3>
                    
                    <div className="flex flex-col gap-3 mt-2 font-sans text-xs">
                      {educationLevels.map((lvl) => (
                        <label 
                          key={lvl.id} 
                          className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                            educationLevel === lvl.id 
                              ? 'border-gold bg-gold/5 shadow-sm' 
                              : 'border-slate-200 hover:border-slate-350 bg-slate-50/50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name="educlevel"
                              value={lvl.id}
                              checked={educationLevel === lvl.id}
                              onChange={() => setEducationLevel(lvl.id)}
                              className="text-gold focus:ring-transparent border-slate-300 w-4 h-4"
                            />
                            <span className="font-bold text-navy">{lvl.label[language]}</span>
                          </div>
                          {educationLevel === lvl.id && <Check className="w-5 h-5 text-gold shrink-0" />}
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 4: Documents Justification upload */}
                {currentStep === 4 && (
                  <div id="step-4-content" className="flex flex-col gap-5">
                    <div className="border-b border-slate-100 pb-3 mb-2">
                      <h3 className="text-base font-bold font-serif text-navy uppercase tracking-wider">
                        {isRtl ? '4. تحميل وثائق الملف الإداري إلكترونياً:' : '4. Téléversement des pièces justificatives :'}
                      </h3>
                      <p className="text-slate-500 mt-1 text-[11px]">
                        {isRtl 
                          ? 'يرجى تحميل بطاقة التعريف الوطنية والصورة الشخصية إجبارياً لحجز مكانك، وباقي الوثائق اختيارياً.' 
                          : 'Veuillez téléverser obligatoirement votre CNI et votre Photo d’identité, les autres documents sont recommandés.'}
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 font-sans text-xs">
                      {(Object.keys(docLabels) as DocKey[]).map((key) => {
                        const labelObj = docLabels[key];
                        const file = uploadedFiles[key];
                        const inputId = `file-input-${key}`;

                        return (
                          <div 
                            key={key} 
                            className={`p-4 rounded-2xl border transition-all ${
                              file?.status === 'completed'
                                ? 'border-emerald-250 bg-emerald-50/10'
                                : file?.status === 'uploading'
                                ? 'border-gold bg-gold/5'
                                : 'border-slate-200 bg-slate-50/30 hover:border-slate-350'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              {/* Left side: Labels */}
                              <div className="flex-1">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-navy text-xs">
                                    {labelObj.title[language]}
                                  </span>
                                  {labelObj.required && (
                                    <span className="text-gold font-bold">*</span>
                                  )}
                                  {labelObj.required && (
                                    <span className="text-[9px] bg-gold/10 text-gold-hover px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                                      {isRtl ? 'إجباري' : 'Obligatoire'}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] text-slate-400 mt-0.5">
                                  {labelObj.subtitle[language]}
                                </p>
                              </div>

                              {/* Right side: Interactive upload state */}
                              <div className="sm:w-48 shrink-0 flex justify-end">
                                {!file ? (
                                  <label 
                                    htmlFor={inputId}
                                    className="py-2 px-4 rounded-xl border border-dashed border-slate-350 bg-white hover:bg-gold/5 hover:border-gold text-[10px] font-bold uppercase tracking-wider text-navy cursor-pointer transition-all flex items-center gap-1.5 justify-center w-full"
                                  >
                                    <Upload className="w-3.5 h-3.5 text-gold shrink-0" />
                                    <span>{isRtl ? 'تحميل الوثيقة' : 'Uploader'}</span>
                                    <input 
                                      id={inputId}
                                      type="file" 
                                      accept=".pdf,.png,.jpg,.jpeg"
                                      onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                          processSimulatedFile(e.target.files[0], key);
                                        }
                                      }}
                                      className="hidden"
                                    />
                                  </label>
                                ) : (
                                  <div className="w-full flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2 truncate flex-grow">
                                      <FileText className="w-4 h-4 text-gold shrink-0" />
                                      <div className="truncate">
                                        <p className="font-bold text-navy truncate max-w-[100px] xs:max-w-[180px] sm:max-w-[120px]" title={file.name}>{file.name}</p>
                                        <p className="text-[9px] text-slate-400">{file.size}</p>
                                      </div>
                                    </div>
                                    
                                    {file.status === 'completed' && (
                                      <button 
                                        onClick={() => {
                                          setUploadedFiles(prev => ({ ...prev, [key]: null }));
                                        }}
                                        className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Processing Progress state */}
                            {file && file.status === 'uploading' && (
                              <div className="mt-3 space-y-1">
                                <div className="flex justify-between text-[9px] text-slate-500 font-medium">
                                  <span>{isRtl ? 'جاري رفع المستند...' : 'Téléversement en cours...'}</span>
                                  <span>{file.progress}%</span>
                                </div>
                                <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                                  <div className="bg-gold h-full rounded-full" style={{ width: `${file.progress}%` }} />
                                </div>
                              </div>
                            )}

                            {/* Done check mark state */}
                            {file && file.status === 'completed' && (
                              <div className="mt-2.5 flex items-center gap-1.5 text-emerald-800 bg-emerald-50/50 py-1.5 px-2.5 rounded-lg font-semibold w-fit text-[10px]">
                                <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                                <span>{isRtl ? 'تم رفع وحفظ المستند بنجاح !' : 'Document validé avec succès !'}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 5: Beautiful Slip Generation & Download PrintableReceipt */}
                {currentStep === 5 && (
                  <div id="step-5-content" className="flex flex-col gap-5 text-center items-center py-4">
                    <div className="p-4 bg-emerald-100 text-emerald-800 rounded-full w-16 h-16 flex items-center justify-center animate-bounce">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    
                    <h3 className="text-xl font-serif font-bold text-navy uppercase tracking-wide">
                      {isRtl ? 'تم استلام طلب التسجيل الأولي بنجاح !' : 'Demande Enregistrée avec Succès !'}
                    </h3>
                    
                    <p className="text-xs text-slate-500 max-w-sm">
                      {isRtl 
                        ? `تهانينا، تم قيد ملفك بنجاح في تكوين: (${selectedFormationObj?.title.ar}) برقم تسجيل: ${registrationId}.`
                        : `Votre dossier d’admission a été pré-approuvé sous l’identifiant unique : ${registrationId}.`}
                    </p>

                    {/* Printable receipt card slip illustration */}
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-left w-full space-y-3 font-sans text-xs mt-3">
                      <div className="flex justify-between items-center border-b border-slate-250 pb-2">
                        <span className="font-bold text-navy uppercase tracking-widest text-[9px]">{isRtl ? 'مدرسة إيلياد — بجاية' : 'ÉCOLE ILIADE ADMISSIONS'}</span>
                        <strong className="text-gold font-mono font-bold">{registrationId}</strong>
                      </div>

                      <div className="space-y-1.5 text-slate-600">
                        <div className="flex justify-between">
                          <span>{isRtl ? 'اسم الطالب:' : 'Candidat :'}</span>
                          <strong className="text-navy">{fullName}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>{isRtl ? 'الهاتف المعتمد:' : 'Téléphone :'}</span>
                          <strong className="text-navy font-mono">{tel}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>{isRtl ? 'الدورة المختارة:' : 'Formation :'}</span>
                          <strong className="text-navy">{selectedFormationObj?.title[language]}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>{isRtl ? 'حقوق التسجيل المفتوحة:' : 'Frais de dossier :'}</span>
                          <strong className="text-gold-hover font-bold">2,000 DA</strong>
                        </div>
                      </div>
                    </div>

                    {/* Action button triggers for printable PDF and WhatsApp confirmation slip */}
                    <div className="w-full flex flex-col sm:flex-row gap-3 mt-4">
                      <button
                        type="button"
                        onClick={printReceiptSlip}
                        className="flex-1 py-3.5 bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Download className="w-4 h-4 shrink-0" />
                        <span>{isRtl ? 'تحميل الوصل والمطالب الورقية (PDF)' : 'Télécharger le Récépissé (PDF)'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleWhatsAppTrigger}
                        className="flex-1 py-3.5 bg-[#25D366] hover:bg-[#20b855] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                        style={{ direction: 'ltr' }}
                      >
                        <MessageSquare className="w-4 h-4 shrink-0" />
                        <span>{isRtl ? 'تأكيد ودفع الرسوم عبر WhatsApp' : 'Contacter Secretaire'}</span>
                      </button>
                    </div>

                    <p className="text-[10px] text-slate-400 mt-2 italic leading-relaxed">
                      {isRtl 
                        ? '* يرجى مرافقة هذا الوصل عند المجيء لمقر المدرسة NUMIDIA (إديمكو) بجاية رفقة ملفك الإداري المكون من: شهادة ميلاد، شهادة مدرسية، نسخة بطاقة التعريف و4 صور.' 
                        : '* Présentez ce reçu imprimé au secrétariat de l’école pour valider vos matières d’apprentissage.'}
                    </p>

                  </div>
                )}
              </motion.div>
            </AnimatePresence>


            {/* Step navigation actions rows */}
            {currentStep < 5 && (
              <div id="form-step-nav" className="flex items-center justify-between border-t border-slate-100 pt-6 mt-8">
                
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  className={`py-2 px-5 text-xs font-bold uppercase tracking-wider rounded-xl border border-slate-200 transition-colors cursor-pointer ${
                    currentStep === 1 
                      ? 'opacity-40 cursor-not-allowed text-slate-300' 
                      : 'text-navy hover:bg-navy hover:text-white'
                  }`}
                >
                  {isRtl ? 'السابق' : 'Précédent'}
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="py-3 px-7 bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow"
                >
                  {isRtl ? 'التالي' : 'Suivant'}
                </button>

              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
