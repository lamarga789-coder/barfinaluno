export type CategoryId = 'all' | 'signature' | 'classics' | 'wines' | 'beers' | 'spirits' | 'beverages' | 'mocktails' | 'tapas';

export type FlavorProfile = 'dulce' | 'acido' | 'ahumado' | 'amargo' | 'herbal' | 'frutal' | 'seco';

export type Allergen = 'gluten' | 'lacteos' | 'frutos_secos' | 'huevo' | 'sulfitos' | 'ninguno';

export interface CocktailItem {
  id: string;
  name: string;
  category: CategoryId;
  subtitle: string;
  description: string;
  price: number;
  abv: number; // Alcohol level %
  image: string;
  ingredients: string[];
  flavors: FlavorProfile[];
  sweetness: number; // 1 to 5
  intensity: number; // 1 to 5
  glassType: string;
  allergens: Allergen[];
  isSignature?: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  headBartenderNote?: string;
  originHistory?: string;
  pairing?: string;
}

export type GalleryCategory = 'all' | 'local' | 'cocktails' | 'vip' | 'events';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  description: string;
  aspectRatio?: 'landscape' | 'portrait' | 'square';
}

export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  zone: 'barra' | 'lounge' | 'terraza' | 'vip';
  specialRequests?: string;
}

export interface CookiePreferences {
  necessary: boolean; // Always true
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
  acceptedAt?: string;
}

export type LegalDocType = 'aviso-legal' | 'privacidad' | 'cookies' | 'consumo-responsable';
