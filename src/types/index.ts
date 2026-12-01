export type ProductCategory =
  | 'cleansers'
  | 'toners'
  | 'serums'
  | 'moisturizers'
  | 'sunscreens'
  | 'eye-creams'
  | 'treatments';

export type BrandId =
  | 'lumiere-paris'
  | 'valais-labs'
  | 'aura-botanica'
  | 'cellule-09'
  | 'solaire-haute'
  | 'epure-clinical';

export interface PartnerBrand {
  id: BrandId;
  name: string;
  origin: string;
  specialty: string;
  ritualStep: string;
  tagline: string;
  description: string;
  pairsWithBrandId: BrandId;
  pairsNote: string;
}

export type SkinType = 'Dry' | 'Balanced' | 'Combination' | 'Oily' | 'Sensitive';

export type SkinConcern =
  | 'Radiance'
  | 'Fine Lines'
  | 'Barrier Repair'
  | 'Hydration'
  | 'Uneven Tone'
  | 'UV Protection';

export type BottleSilhouette = 'dropper' | 'jar' | 'pump' | 'flacon' | 'tube' | 'ampoule';

export interface ProductVariant {
  id: string;
  size: string;
  price: number;
  sku: string;
  inStock: boolean;
}

export interface ClinicalClaim {
  stat: string;
  label: string;
  studyNote: string;
}

export interface Product {
  id: string;
  slug: string;
  brandId: BrandId;
  brandName: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  categoryLabel: string;
  tag?: string;
  price: number;
  image: string;
  silhouette: BottleSilhouette;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  editorialDescription: string;
  variants: ProductVariant[];
  keyIngredientIds: string[];
  correlatedProductIds: string[];
  fullIngredients: string;
  benefits: string[];
  clinicalClaims: ClinicalClaim[];
  usageMorning: string;
  usageEvening: string;
  skinTypes: SkinType[];
  concerns: SkinConcern[];
  texture: string;
  scentProfile: string;
  featured?: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  scientificName: string;
  origin: string;
  category: 'Bio-Ferment' | 'Peptide Complex' | 'Botanical Active' | 'Barrier Lipid' | 'Antioxidant';
  concentrationRange: string;
  summary: string;
  mechanism: string;
  benefits: string[];
  compatibleSkinTypes: SkinType[];
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  image: string;
  paragraphs: string[];
  keyTakeaways: string[];
  featuredProductIds: string[];
}

export interface CustomerReview {
  id: string;
  productId: string;
  productName: string;
  authorName: string;
  authorLocation: string;
  skinType: SkinType;
  ageRange: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface OrderItemSnapshot {
  productId: string;
  productName: string;
  brandName: string;
  variantSize: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: 'Confirmed' | 'Preparing at Atelier' | 'Shipped';
  items: OrderItemSnapshot[];
  samples: string[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  shippingCost: number;
  tax: number;
  total: number;
  paymentMethod: 'Card' | 'Cash on Delivery';
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    line1: string;
    city: string;
    postalCode: string;
    country: string;
  };
}

export interface SavedSkinProfile {
  skinType: SkinType;
  concerns: SkinConcern[];
  sensitivity: 'Low' | 'Moderate' | 'High';
  climate: 'Humid' | 'Temperate' | 'Dry / Cold';
  completedAt: string;
  recommendedProductIds: string[];
}

export interface UserAccount {
  signedIn: boolean;
  name: string;
  email: string;
  memberTier: 'Atelier Member' | 'Privé Circle';
  defaultAddress?: {
    phone: string;
    line1: string;
    city: string;
    postalCode: string;
    country: string;
  };
  skinProfile?: SavedSkinProfile;
}

export type PageRoute =
  | 'home'
  | 'collections'
  | 'brands'
  | 'product'
  | 'diagnostic'
  | 'ingredients'
  | 'journal'
  | 'about'
  | 'reviews'
  | 'contact'
  | 'account'
  | 'checkout'
  | 'order-confirmation';
