export interface MineralComposition {
  calcium: string;
  magnesium: string;
  potassium: string;
  sodium: string;
  bicarbonates: string;
  tds: string;
  ph: string;
}

export interface ProductVariant {
  id: string;
  size: string;
  volumeMl: number;
  price: number;
  packOf: number;
  fillPercent: number;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: 'pocket' | 'everyday' | 'family' | 'commercial';
  badge?: string;
  image: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  variants: ProductVariant[];
  minerals: MineralComposition;
  features: string[];
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface FaqItem {
  id: string;
  category: 'Purification' | 'Orders & Delivery' | 'Quality & Safety' | 'Sustainability';
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  rating: number;
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  hours: string;
  type: 'Distributor' | 'Retail Hub' | 'Flagship';
}

export interface ProcessStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  color: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  code: string;
  validUntil: string;
  description: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  description: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  size: string;
  price: number;
  quantity: number;
  image: string;
}
