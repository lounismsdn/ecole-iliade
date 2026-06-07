import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle, Navigation } from 'lucide-react';
import { Language } from '../types';

interface ContactViewProps {
  language: Language;
}

export default function ContactView({ language }: ContactViewProps) {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const isRtl = language === 'ar';

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() === '' || message.trim() === '') {
      alert(isRtl ? 'يرجى ملء الاسم والرسالة أولاً.' : 'Veuillez saisir au moins votre nom et votre message.');
      return;
    }
    
    setIsSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 200);
  };

  const adminTel = '0542 89 07 03 / 0697 64 89 80';
  const adminEmail = 'contact@ecoleiliade.com';
  const whatsappUrl = `https://wa.me/213542890703?text=${encodeURIComponent(
    isRtl ? 'مرحباً، أود طرح سؤال بخصوص مدرسة إيلياد.' : 'Bonjour, je souhaite poser une question à l’École Iliade.'
  )}`;

  return (
    <div id="contact-portal" className="pt-24 pb-16 md:pt-32 md:pb-24 animate-fade-in font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
            {isRtl ? 'قسم الاتصالات وقنوات التواصل' : 'CONTACTEZ L’ADMINISTRATION'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-navy mt-1">
            {isRtl ? 'تواصل معنا الآن' : 'Contactez-nous'}
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto my-3.5 rounded-full"></div>
          <p className="text-xs sm:text-sm text-slate">
            {isRtl 
              ? 'نحن هنا للإجابة على جميع أسئلتكم، مساعدتكم في التسجيل أو إطلاعكم على تفاصيل الدفع المريحة.' 
              : 'Nous sommes disponibles pour répondre à toutes vos questions concernant nos formations et ateliers.'}
          </p>
        </div>

        {/* 2-Column Responsive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-navy/5 shadow-md">
            
            {isSubmitted ? (
              <div className="text-center py-8 flex flex-col items-center gap-4">
                <div className="p-3 bg-green-100 rounded-full text-green-700 w-14 h-14 flex items-center justify-center mb-1">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-serif font-bold text-navy">
                  {isRtl ? 'تم إرسال رسالتك بنجاح!' : 'Message envoyé avec succès !'}
                </h3>
                <p className="text-xs text-slate max-w-md mx-auto leading-relaxed">
                  {isRtl 
                    ? 'شكراً لتواصلك مع مدرسة إيلياد. سيقوم عون الاستقبال بالرد عليك إما هاتفياً أو عبر البريد المرفق في أقل من 24 ساعة.' 
                    : 'Merci d’avoir contacté l’École Iliade. Notre équipe administrative vous répondra par courriel ou téléphone sous 24 heures.'}
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 py-2.5 px-6 bg-navy text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  {isRtl ? 'إرسال رسالة أخرى' : 'Envoyer un autre message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendInquiry} className="flex flex-col gap-5 text-xs font-sans">
                <h2 className="text-base sm:text-lg font-serif font-bold text-navy mb-2 border-b border-navy/5 pb-2">
                  {isRtl ? 'نموذج بريد الاستفسار الآمن' : 'Formulaire de contact'}
                </h2>

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-semibold text-navy uppercase tracking-wide">
                    {isRtl ? 'الاسم الكامل *' : 'Nom Complet *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Karim Benali"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-ivory border border-navy/10 focus:border-gold px-4 py-3 rounded-xl outline-none focus:ring-1 focus:ring-gold text-navy text-xs"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-semibold text-navy uppercase tracking-wide">
                    {isRtl ? 'البريد الإلكتروني' : 'Adresse Email'}
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. karim@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-ivory border border-navy/10 focus:border-gold py-3 px-4 rounded-xl outline-none focus:ring-1 focus:ring-gold text-navy text-xs"
                  />
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-semibold text-navy uppercase tracking-wide">
                    {isRtl ? 'موضوع السؤال' : 'Sujet ou Formation recherchée'}
                  </label>
                  <input
                    type="text"
                    placeholder={isRtl ? 'e.g. استفسار بخصوص الدفع بالتقسيط' : 'e.g. Renseignements sur le CAP Cuisine'}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-ivory border border-navy/10 focus:border-gold py-3 px-4 rounded-xl outline-none focus:ring-1 focus:ring-gold text-navy text-xs"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-semibold text-navy uppercase tracking-wide">
                    {isRtl ? 'نص الرسالة والاستفسار *' : 'Votre Message *'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder={isRtl ? 'اكتب ملاحظاتك أو أسئلتك هنا بالتحديد...' : 'Décrivez en détail votre question ici...'}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-ivory border border-navy/10 focus:border-gold py-3 px-4 rounded-xl outline-none focus:ring-1 focus:ring-gold text-navy text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full sm:w-fit py-3.5 px-8 bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow shadow-navy/10 flex items-center justify-center gap-2 cursor-pointer ml-auto"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>{isRtl ? 'إرسال الاستفسار الآن' : 'Envoyer le message'}</span>
                </button>
              </form>
            )}

          </div>

          {/* RIGHT COLUMN: Info Contact list & Virtual Vector map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* 1. Address, Phone, Hours details card */}
            <div className="bg-white p-6 rounded-2xl border border-navy/5 shadow-sm flex flex-col gap-4">
              
              <h2 className="text-base sm:text-lg font-serif font-bold text-navy border-b border-navy/5 pb-2 uppercase tracking-wide">
                {isRtl ? 'بيانات الأمان والموقع' : 'Informations utiles'}
              </h2>

              <div className="flex flex-col gap-4 text-xs font-sans text-slate">
                
                {/* Telephone */}
                <div className="flex gap-3">
                  <div className="p-2 bg-gold/10 text-gold-hover rounded-xl shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy uppercase tracking-wide">{isRtl ? 'رقم الهاتف الإداري:' : 'TÉLÉPHONE'}</h3>
                    <p className="text-sm font-bold text-navy mt-1" dir="ltr">{adminTel}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3">
                  <div className="p-2 bg-gold/10 text-gold-hover rounded-xl shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy uppercase tracking-wide">{isRtl ? 'البريد الإلكتروني الرسمي:' : 'EMAIL'}</h3>
                    <p className="text-sm font-semibold text-navy mt-1">{adminEmail}</p>
                  </div>
                </div>

                {/* Location Address */}
                <div className="flex gap-3">
                  <div className="p-2 bg-gold/10 text-gold-hover rounded-xl shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy uppercase tracking-wide">{isRtl ? 'العنوان الجغرافي:' : 'ADRESSE'}</h3>
                    <p className="text-xs font-semibold text-navy mt-1">
                      {isRtl ? 'إقامة نوميديا، شارع محفوظي فاتح، إديمكو، بجاية (06000)' : 'Résidence NUMIDIA, Rue MAHFOUDI Fatah, EDIMCO, Béjaïa (06000)'}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-3">
                  <div className="p-2 bg-gold/10 text-gold-hover rounded-xl shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy uppercase tracking-wide">{isRtl ? 'أوقات العمل واستقبال الملفات:' : 'HORAIRES'}</h3>
                    <p className="text-xs font-semibold text-navy mt-1">
                      {isRtl ? 'الأحد إلى الخميس: 08:00 صباحاً — 17:00 مساءً' : 'Dimanche au Jeudi : 08:00 — 17:00'}
                    </p>
                  </div>
                </div>

              </div>

              {/* Direct active WhatsApp link */}
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-center py-3.5 bg-[#25D366] hover:bg-[#20b855] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                style={{ direction: 'ltr' }}
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isRtl ? 'اضغط للدردشة المباشرة عبر WhatsApp' : 'Discuter sur WhatsApp'}</span>
              </a>

            </div>

            {/* 2. Interactive Google Map */}
            <div id="google-map-container" className="bg-white rounded-2xl border border-navy/5 shadow-md overflow-hidden flex flex-col min-h-[250px] sm:min-h-[320px] relative">
              {/* Map Title Bar */}
              <div className="bg-navy px-4 py-3 text-white flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold" />
                  <span className="font-serif font-bold uppercase tracking-wider">
                    {isRtl ? 'الموقع التفاعلي للمدرسة' : 'Localisation Interactive'}
                  </span>
                </div>
                <a
                  href="https://maps.app.goo.gl/bFSexf1rWdmVf5kK8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gold hover:bg-gold-hover text-navy text-[10px] font-bold px-2.5 py-1 rounded-lg transition-all flex items-center gap-1"
                >
                  <Navigation className="w-3 h-3" />
                  <span>{isRtl ? 'خرائط Google' : 'Google Maps'}</span>
                </a>
              </div>

              {/* Live Iframe Map */}
              <div className="flex-1 w-full h-full relative min-h-[190px] sm:min-h-[260px]">
                <iframe
                  src="https://maps.google.com/maps?q=36.7456992,5.0512856+(École%20ILIADE%20formation)&t=&z=17&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                  title="École ILIADE Location Map"
                ></iframe>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
