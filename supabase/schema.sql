-- ============================================================
-- EVLocator — Supabase Database Schema
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================================

-- ============================================================
-- TABLE: operators
-- ============================================================
create table if not exists operators (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  website text,
  logo_url text,
  created_at timestamptz default now()
);

-- ============================================================
-- TABLE: cities
-- ============================================================
create table if not exists cities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  state text not null,
  state_slug text not null,
  lat double precision,
  lng double precision,
  description text,
  image_url text,
  created_at timestamptz default now()
);

-- ============================================================
-- TABLE: stations
-- ============================================================
create table if not exists stations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  address text not null,
  city_slug text not null references cities(slug),
  state text not null,
  lat double precision not null,
  lng double precision not null,
  phone text,
  website text,
  operator_slug text references operators(slug),
  charger_types text[] not null default '{}',
  power_kw integer,
  price_per_kwh numeric(10,2),
  opening_hours text default '24 Hours',
  amenities text[] default '{}',
  total_connectors integer default 1,
  status text default 'open' check (status in ('open','closed','coming_soon')),
  is_verified boolean default false,
  is_featured boolean default false,
  images text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_stations_city on stations(city_slug);
create index if not exists idx_stations_operator on stations(operator_slug);
create index if not exists idx_stations_status on stations(status);
create index if not exists idx_stations_slug on stations(slug);

-- ============================================================
-- TABLE: reviews
-- ============================================================
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  station_id uuid not null references stations(id) on delete cascade,
  user_id uuid references auth.users(id),
  user_name text not null,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

create index if not exists idx_reviews_station on reviews(station_id);

-- ============================================================
-- TABLE: blog_posts
-- ============================================================
create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null,
  cover_image text,
  category text,
  author text default 'EVLocator Team',
  is_published boolean default false,
  published_at timestamptz,
  created_at timestamptz default now()
);

-- ============================================================
-- TABLE: station_submissions
-- ============================================================
create table if not exists station_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  city text not null,
  state text not null,
  lat double precision,
  lng double precision,
  phone text,
  operator text,
  charger_types text[] default '{}',
  power_kw integer,
  price_per_kwh numeric(10,2),
  opening_hours text,
  amenities text[] default '{}',
  submitter_email text,
  status text default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz default now()
);

-- ============================================================
-- VIEWS: Aggregated Statistics
-- ============================================================

-- Station rating aggregation
create or replace view station_ratings as
select
  station_id,
  round(avg(rating)::numeric, 1) as avg_rating,
  count(*) as review_count
from reviews
group by station_id;

-- City statistics
create or replace view city_stats as
select
  c.slug as city_slug,
  c.name as city_name,
  c.state,
  c.lat,
  c.lng,
  c.description,
  c.image_url,
  count(s.id) as station_count,
  count(distinct s.operator_slug) as operator_count,
  count(case when 'CCS2' = any(s.charger_types) or 'DC Fast' = any(s.charger_types) then 1 end) as fast_charger_count
from cities c
left join stations s on s.city_slug = c.slug
group by c.slug, c.name, c.state, c.lat, c.lng, c.description, c.image_url;

-- Operator statistics
create or replace view operator_stats as
select
  o.slug as operator_slug,
  o.name as operator_name,
  o.description,
  o.website,
  o.logo_url,
  count(s.id) as station_count,
  count(distinct s.city_slug) as city_count
from operators o
left join stations s on s.operator_slug = o.slug
group by o.slug, o.name, o.description, o.website, o.logo_url;

-- ============================================================
-- FUNCTION: Haversine distance for nearby stations
-- ============================================================
create or replace function nearby_stations(
  user_lat double precision,
  user_lng double precision,
  radius_km double precision default 10
)
returns table (
  id uuid,
  name text,
  slug text,
  address text,
  city_slug text,
  lat double precision,
  lng double precision,
  operator_slug text,
  charger_types text[],
  power_kw integer,
  price_per_kwh numeric,
  status text,
  distance_km double precision
)
language sql
stable
as $$
  select * from (
    select
      s.id,
      s.name,
      s.slug,
      s.address,
      s.city_slug,
      s.lat,
      s.lng,
      s.operator_slug,
      s.charger_types,
      s.power_kw,
      s.price_per_kwh,
      s.status,
      (6371 * acos(
        cos(radians(user_lat)) * cos(radians(s.lat)) *
        cos(radians(s.lng) - radians(user_lng)) +
        sin(radians(user_lat)) * sin(radians(s.lat))
      )) as distance_km
    from stations s
    where s.status = 'open'
  ) sub
  where sub.distance_km <= radius_km
  order by sub.distance_km;
$$;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Stations: public read
alter table stations enable row level security;
create policy "Public read stations" on stations for select using (true);

-- Cities: public read
alter table cities enable row level security;
create policy "Public read cities" on cities for select using (true);

-- Operators: public read
alter table operators enable row level security;
create policy "Public read operators" on operators for select using (true);

-- Reviews: public read, authenticated insert
alter table reviews enable row level security;
create policy "Public read reviews" on reviews for select using (true);
create policy "Authenticated insert reviews" on reviews for insert with check (auth.uid() = user_id);

-- Blog posts: public read published only
alter table blog_posts enable row level security;
create policy "Public read published posts" on blog_posts for select using (is_published = true);

-- Station submissions: anyone can insert
alter table station_submissions enable row level security;
create policy "Anyone can submit stations" on station_submissions for insert with check (true);
