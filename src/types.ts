export interface Amenity {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'esporte' | 'bem-estar' | 'infraestrutura' | 'lazer';
  imageUrl: string;
  highlights: string[];
}

export interface PaymentPlan {
  id: string;
  title: string;
  subtitle: string;
  priceText?: string;
  badge?: string;
  features: string[];
  isHighlighted: boolean;
  ctaText: string;
}

export interface MapZone {
  id: string;
  letter: string;
  title: string;
  subtitle: string;
  description: string;
  amenities: string[];
  icon: string;
}

export interface LocationHighlight {
  title: string;
  subtitle: string;
  distance: string;
  time: string;
  icon: 'map-pin' | 'plane' | 'car' | 'building';
  description: string;
}

export interface LeadFormData {
  name: string;
  phone: string;
  interest: string;
  message?: string;
}
