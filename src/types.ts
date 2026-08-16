export type CategorySlug =
  | 'snacks'
  | 'sweets'
  | 'pickles'
  | 'spices'
  | 'drinks'
  | 'gift-boxes';

export interface Category {
  slug: CategorySlug;
  name: string;
  malayalamName: string;
  tagline: string;
  image: string;
}

export interface District {
  id: string;
  name: string;
  tagline: string;
  specialty: string;
  products: number[];
}

export interface Product {
  id: number;
  name: string;
  malayalamName: string;
  category: CategorySlug;
  origin: string;
  districtId: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  weights: string[];
  description: string;
  ingredients: string;
  storage: string;
  image: string;
  gallery: string[];
  featured: boolean;
  isNew?: boolean;
  veg: boolean;
  stock: number;
  moods: string[];
}
