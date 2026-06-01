export type Language = 'fr' | 'ar';

export type Screen = 'home' | 'about' | 'formations' | 'formation-detail' | 'admission' | 'contact' | 'news' | 'admin';

export interface Formation {
  id: string;
  category: 'diplomante' | 'qualifiante' | 'carte' | 'atelier';
  title: Record<Language, string>;
  description: Record<Language, string>;
  duration: Record<Language, string>;
  certification: Record<Language, string>;
  image: string;
  overview: Record<Language, string>;
  objectives: Record<Language, string[]>;
  modules: Record<Language, string[]>;
  requirements: Record<Language, string[]>;
  opportunities: Record<Language, string[]>;
  price?: number;
  promo_price?: number | null;
  status?: 'Draft' | 'Published';
  video_url?: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: Record<Language, string>;
  content: Record<Language, string>;
  image: string;
  category: Record<Language, string>;
}

export interface Testimonial {
  id: string;
  name: string;
  role: Record<Language, string>;
  avatar: string;
  text: Record<Language, string>;
  rating: number;
}

export interface TrustBadgeItem {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  iconName: string;
}

export interface AdmissionFormState {
  formationId: string;
  fullName: string;
  birthDate: string;
  phone: string;
  email: string;
  educationLevel: string;
  uploadedFileName: string | null;
  uploadedFileUrl: string | null;
}
