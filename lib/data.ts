/* ============================================================
   EVLocator — Data Access Layer
   All Supabase queries centralized here
   ============================================================ */

import { createServerClient } from './supabase';
import type {
  Station,
  StationWithOperator,
  StationWithDetails,
  Review,
  CityStats,
  OperatorStats,
  BlogPost,
  StationSubmission,
  StationFilters,
} from './database.types';

/* ============================================================
   STATIONS
   ============================================================ */

export async function getAllStations(): Promise<StationWithOperator[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('stations')
    .select('*, operator:operators(name, logo_url)')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching stations:', error);
    return [];
  }
  return data || [];
}

export async function getStationBySlug(
  slug: string
): Promise<StationWithDetails | null> {
  const supabase = createServerClient();

  /* Fetch station with operator */
  const { data: station, error } = await supabase
    .from('stations')
    .select('*, operator:operators(name, logo_url)')
    .eq('slug', slug)
    .single();

  if (error || !station) {
    console.error('Error fetching station:', error);
    return null;
  }

  /* Fetch reviews */
  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('station_id', station.id)
    .order('created_at', { ascending: false });

  /* Fetch rating */
  const { data: rating } = await supabase
    .from('station_ratings')
    .select('*')
    .eq('station_id', station.id)
    .single();

  return {
    ...station,
    reviews: reviews || [],
    avg_rating: rating?.avg_rating ?? null,
    review_count: rating?.review_count ?? 0,
  };
}

export async function getStationsByCity(
  citySlug: string
): Promise<StationWithOperator[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('stations')
    .select('*, operator:operators(name, logo_url)')
    .eq('city_slug', citySlug)
    .order('is_featured', { ascending: false })
    .order('name');

  if (error) {
    console.error('Error fetching city stations:', error);
    return [];
  }
  return data || [];
}

export async function getStationsByOperator(
  operatorSlug: string
): Promise<StationWithOperator[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('stations')
    .select('*, operator:operators(name, logo_url)')
    .eq('operator_slug', operatorSlug)
    .order('city_slug')
    .order('name');

  if (error) {
    console.error('Error fetching operator stations:', error);
    return [];
  }
  return data || [];
}

export async function getFeaturedStations(): Promise<StationWithOperator[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('stations')
    .select('*, operator:operators(name, logo_url)')
    .eq('is_featured', true)
    .limit(8);

  if (error) {
    console.error('Error fetching featured stations:', error);
    return [];
  }
  return data || [];
}

export async function getRecentStations(
  limit = 4
): Promise<StationWithOperator[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('stations')
    .select('*, operator:operators(name, logo_url)')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching recent stations:', error);
    return [];
  }
  return data || [];
}

export async function getAllStationSlugs(): Promise<string[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase.from('stations').select('slug');

  if (error) {
    console.error('Error fetching station slugs:', error);
    return [];
  }
  return (data || []).map((s) => s.slug);
}

export async function getNearbyStations(
  lat: number,
  lng: number,
  currentSlug: string,
  limit = 4
): Promise<StationWithOperator[]> {
  /* Simple approach: fetch all stations and sort by distance client-side
     For production with many stations, use the nearby_stations SQL function */
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('stations')
    .select('*, operator:operators(name, logo_url)')
    .neq('slug', currentSlug)
    .eq('status', 'open');

  if (error || !data) return [];

  /* Calculate distance and sort */
  const R = 6371;
  const withDistance = data.map((station) => {
    const dLat = ((station.lat - lat) * Math.PI) / 180;
    const dLng = ((station.lng - lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat * Math.PI) / 180) *
        Math.cos((station.lat * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return { ...station, distance: Math.round(R * c * 10) / 10 };
  });

  withDistance.sort((a, b) => a.distance - b.distance);
  return withDistance.slice(0, limit);
}

export async function searchStations(
  filters: StationFilters
): Promise<StationWithOperator[]> {
  const supabase = createServerClient();
  let query = supabase
    .from('stations')
    .select('*, operator:operators(name, logo_url)');

  if (filters.city) {
    query = query.eq('city_slug', filters.city);
  }
  if (filters.operator) {
    query = query.eq('operator_slug', filters.operator);
  }
  if (filters.chargerType) {
    query = query.contains('charger_types', [filters.chargerType]);
  }
  if (filters.minPower) {
    query = query.gte('power_kw', filters.minPower);
  }
  if (filters.status) {
    query = query.eq('status', filters.status);
  }
  if (filters.query) {
    query = query.or(
      `name.ilike.%${filters.query}%,address.ilike.%${filters.query}%`
    );
  }

  const { data, error } = await query
    .order('is_featured', { ascending: false })
    .order('name');

  if (error) {
    console.error('Error searching stations:', error);
    return [];
  }
  return data || [];
}

export async function getTotalStationCount(): Promise<number> {
  const supabase = createServerClient();
  const { count, error } = await supabase
    .from('stations')
    .select('*', { count: 'exact', head: true });

  if (error) return 0;
  return count || 0;
}

/* ============================================================
   CITIES
   ============================================================ */

export async function getAllCities(): Promise<CityStats[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('city_stats')
    .select('*')
    .order('station_count', { ascending: false });

  if (error) {
    console.error('Error fetching cities:', error);
    return [];
  }
  return data || [];
}

export async function getCityBySlug(
  slug: string
): Promise<CityStats | null> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('city_stats')
    .select('*')
    .eq('city_slug', slug)
    .single();

  if (error) {
    console.error('Error fetching city:', error);
    return null;
  }
  return data;
}

export async function getAllCitySlugs(): Promise<string[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase.from('cities').select('slug');

  if (error) {
    console.error('Error fetching city slugs:', error);
    return [];
  }
  return (data || []).map((c) => c.slug);
}

/* ============================================================
   OPERATORS
   ============================================================ */

export async function getAllOperators(): Promise<OperatorStats[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('operator_stats')
    .select('*')
    .order('station_count', { ascending: false });

  if (error) {
    console.error('Error fetching operators:', error);
    return [];
  }
  return data || [];
}

export async function getOperatorBySlug(
  slug: string
): Promise<OperatorStats | null> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('operator_stats')
    .select('*')
    .eq('operator_slug', slug)
    .single();

  if (error) {
    console.error('Error fetching operator:', error);
    return null;
  }
  return data;
}

export async function getAllOperatorSlugs(): Promise<string[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase.from('operators').select('slug');

  if (error) {
    console.error('Error fetching operator slugs:', error);
    return [];
  }
  return (data || []).map((o) => o.slug);
}

/* ============================================================
   REVIEWS
   ============================================================ */

export async function getReviewsByStation(
  stationId: string
): Promise<Review[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('station_id', stationId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }
  return data || [];
}

/* ============================================================
   BLOG
   ============================================================ */

export async function getBlogPosts(): Promise<BlogPost[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false });

  if (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
  return data || [];
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
  return data;
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('blog_posts')
    .select('slug')
    .eq('is_published', true);

  if (error) return [];
  return (data || []).map((p) => p.slug);
}

/* ============================================================
   SUBMISSIONS
   ============================================================ */

export async function submitStation(
  submission: StationSubmission
): Promise<{ success: boolean; error?: string }> {
  const supabase = createServerClient();
  const { error } = await supabase
    .from('station_submissions')
    .insert(submission);

  if (error) {
    console.error('Error submitting station:', error);
    return { success: false, error: error.message };
  }
  return { success: true };
}
