/* ============================================================
   EVLocator — Database TypeScript Types
   Mirrors the Supabase schema tables
   ============================================================ */

export interface Operator {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  website: string | null;
  logo_url: string | null;
  created_at: string;
}

export interface City {
  id: string;
  name: string;
  slug: string;
  state: string;
  state_slug: string;
  lat: number | null;
  lng: number | null;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

export interface Station {
  id: string;
  name: string;
  slug: string;
  address: string;
  city_slug: string;
  state: string;
  lat: number;
  lng: number;
  phone: string | null;
  website: string | null;
  operator_slug: string | null;
  charger_types: string[];
  power_kw: number | null;
  price_per_kwh: number | null;
  opening_hours: string | null;
  amenities: string[];
  total_connectors: number;
  status: 'open' | 'closed' | 'coming_soon';
  is_verified: boolean;
  is_featured: boolean;
  images: string[];
  created_at: string;
  updated_at: string;
}

export interface StationWithOperator extends Station {
  operator: Pick<Operator, 'name' | 'logo_url'> | null;
}

export interface StationWithDetails extends StationWithOperator {
  avg_rating: number | null;
  review_count: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  station_id: string;
  user_id: string | null;
  user_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  category: string | null;
  author: string;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
}

export interface StationSubmission {
  name: string;
  address: string;
  city: string;
  state: string;
  lat: number | null;
  lng: number | null;
  phone: string | null;
  operator: string | null;
  charger_types: string[];
  power_kw: number | null;
  price_per_kwh: number | null;
  opening_hours: string | null;
  amenities: string[];
  submitter_email: string | null;
}

/* View types */
export interface CityStats {
  city_slug: string;
  city_name: string;
  state: string;
  lat: number | null;
  lng: number | null;
  description: string | null;
  image_url: string | null;
  station_count: number;
  operator_count: number;
  fast_charger_count: number;
}

export interface OperatorStats {
  operator_slug: string;
  operator_name: string;
  description: string | null;
  website: string | null;
  logo_url: string | null;
  station_count: number;
  city_count: number;
}

export interface StationRating {
  station_id: string;
  avg_rating: number;
  review_count: number;
}

/* Filter types */
export interface StationFilters {
  city?: string;
  operator?: string;
  chargerType?: string;
  minPower?: number;
  status?: string;
  query?: string;
}
