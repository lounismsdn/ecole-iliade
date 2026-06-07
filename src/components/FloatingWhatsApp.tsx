import React from 'react';
import { MessageSquare } from 'lucide-react';
import { Language } from '../types';

interface FloatingWhatsAppProps {
  language: Language;
}

export default function FloatingWhatsApp({ language }: FloatingWhatsAppProps) {
  const isRtl = language === 'ar';
  
  const text = isRtl 
    ? 'تواصل معنا عبر واتساب' 
    : 'Nous contacter via WhatsApp';
    
  const phoneNumber = '213542890703'; // Real administrative WhatsApp mobile contact
  const message = isRtl 
    ? 'مرحباً مدرسة إيلياد، أريد الاستفسار عن التسجيل في دوراتكم التكوينية.' 
    : 'Bonjour École Iliade, je souhaite me renseigner sur les inscriptions.';
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      id="floating-whatsapp-btn"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center bg-[#25D366] text-white p-3.5 md:py-3 md:px-5 rounded-full shadow-2xl hover:bg-[#20b855] hover:scale-105 active:scale-95 transition-all duration-300 font-medium text-sm group"
      style={{ direction: 'ltr' }} // Always maintain neat button structure
    >
      <div className="relative">
        <MessageSquare className="w-5 h-5 animate-pulse" />
        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-400"></span>
        </span>
      </div>
      <span className="hidden md:inline-block max-w-0 md:max-w-xs overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap">
        {text}
      </span>
    </a>
  );
}
