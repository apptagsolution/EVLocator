/* ============================================================
   Search Results Page — Client Component
   Reads URL search params and queries Supabase client-side
   ============================================================ */
'use client';

import { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  SlidersHorizontal,
  X,
  Zap,
  ArrowRight,
} from 'lucide-react';
import { getSupabaseBrowserClient } from '@/lib/supabase';
import type { StationWithOperator } from '@/lib/database.types';
import StationCard from '@/components/StationCard/StationCard';
import InteractiveMap from '@/components/InteractiveMap/InteractiveMap';
import styles from './page.module.css';

/* ---- Constants ---- */
const OPERATORS = [
  { slug: 'tata-power', label: 'Tata Power' },
  { slug: 'chargezone', label: 'ChargeZone' },
  { slug: 'statiq', label: 'Statiq' },
  { slug: 'ather-grid', label: 'Ather Grid' },
  { slug: 'bp-pulse', label: 'bp Pulse' },
  { slug: 'jio-bp', label: 'Jio-bp' },
];

const CHARGER_TYPES = ['CCS2', 'Type 2', 'DC Fast', 'CHAdeMO', 'AC'];

const POWER_OPTIONS = [
  { value: '', label: 'Any Power' },
  { value: '7', label: '7 kW+' },
  { value: '22', label: '22 kW+' },
  { value: '50', label: '50 kW+' },
  { value: '100', label: '100 kW+' },
  { value: '150', label: '150 kW+' },
];

type SortOption = 'relevance' | 'name-asc' | 'price-low';

/* ---- Inner component that uses useSearchParams ---- */
function SearchResultsInner() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const paramCity = searchParams.get('city') || '';
  const paramChargerType = searchParams.get('chargerType') || '';
  const paramQuery = searchParams.get('query') || '';
  const paramOperator = searchParams.get('operator') || '';

  /* State */
  const [stations, setStations] = useState<StationWithOperator[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<SortOption>('relevance');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  /* Search query input state */
  const [searchQueryInput, setSearchQueryInput] = useState(paramQuery);

  /* Filter state */
  const [selectedOperators, setSelectedOperators] = useState<string[]>(
    paramOperator ? [paramOperator] : []
  );
  const [selectedChargerTypes, setSelectedChargerTypes] = useState<string[]>(
    paramChargerType ? [paramChargerType] : []
  );
  const [minPower, setMinPower] = useState('');

  /* Sync local filter states with URL changes */
  useEffect(() => {
    setSelectedOperators(paramOperator ? [paramOperator] : []);
  }, [paramOperator]);

  useEffect(() => {
    setSelectedChargerTypes(paramChargerType ? [paramChargerType] : []);
  }, [paramChargerType]);

  useEffect(() => {
    setSearchQueryInput(paramQuery);
  }, [paramQuery]);

  const updateSearchQuery = (newQuery: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (newQuery.trim()) {
      params.set('query', newQuery.trim());
    } else {
      params.delete('query');
    }
    router.push(`/search?${params.toString()}`);
  };

  const handleSearchSubmit = () => {
    updateSearchQuery(searchQueryInput);
  };

  /* Fetch stations */
  const fetchStations = useCallback(async () => {
    setLoading(true);
    const supabase = getSupabaseBrowserClient();

    let query = supabase
      .from('stations')
      .select('*, operator:operators(name, logo_url)');

    if (paramCity) {
      query = query.eq('city_slug', paramCity);
    }
    if (paramQuery) {
      query = query.or(
        `name.ilike.%${paramQuery}%,address.ilike.%${paramQuery}%`
      );
    }

    /* Operator filter */
    if (selectedOperators.length === 1) {
      query = query.eq('operator_slug', selectedOperators[0]);
    } else if (selectedOperators.length > 1) {
      query = query.in('operator_slug', selectedOperators);
    }

    /* Charger type filter */
    if (selectedChargerTypes.length > 0) {
      query = (query as any).overlaps('charger_types', selectedChargerTypes);
    }

    /* Power filter */
    if (minPower) {
      query = query.gte('power_kw', Number(minPower));
    }

    const { data, error } = await query
      .order('is_featured', { ascending: false })
      .order('name');

    if (error) {
      console.error('Search error:', error);
      setStations([]);
    } else {
      setStations(data || []);
    }
    setLoading(false);
  }, [paramCity, paramQuery, selectedOperators, selectedChargerTypes, minPower]);

  useEffect(() => {
    fetchStations();
  }, [fetchStations]);

  /* Sort stations */
  const sortedStations = [...stations].sort((a, b) => {
    switch (sort) {
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'price-low':
        return (a.price_per_kwh ?? 999) - (b.price_per_kwh ?? 999);
      default:
        return 0; // relevance = default order
    }
  });

  /* Toggle helpers */
  const toggleOperator = (slug: string) => {
    setSelectedOperators((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleChargerType = (type: string) => {
    setSelectedChargerTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const clearFilters = () => {
    setSelectedOperators([]);
    setSelectedChargerTypes([]);
    setMinPower('');
    router.push('/search');
  };

  const hasActiveFilters =
    selectedOperators.length > 0 ||
    selectedChargerTypes.length > 0 ||
    minPower !== '' ||
    paramQuery !== '' ||
    paramCity !== '';

  /* Page title */
  const pageTitle = paramQuery
    ? `Search results for "${paramQuery}"`
    : paramCity
      ? `Stations in ${paramCity.replace(/-/g, ' ')}`
      : 'Browse All Charging Stations';

  /* Filter sidebar JSX (shared between desktop sidebar and mobile drawer) */
  const filterContent = (
    <>
      {/* Operators */}
      <div className={styles.filterGroup}>
        <span className={styles.filterLabel}>Operator</span>
        <div className={styles.checkboxList}>
          {OPERATORS.map((op) => (
            <label key={op.slug} className={styles.checkboxItem}>
              <input
                type="checkbox"
                checked={selectedOperators.includes(op.slug)}
                onChange={() => toggleOperator(op.slug)}
              />
              <span>{op.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Charger Types */}
      <div className={styles.filterGroup}>
        <span className={styles.filterLabel}>Charger Type</span>
        <div className={styles.checkboxList}>
          {CHARGER_TYPES.map((type) => (
            <label key={type} className={styles.checkboxItem}>
              <input
                type="checkbox"
                checked={selectedChargerTypes.includes(type)}
                onChange={() => toggleChargerType(type)}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Power */}
      <div className={styles.filterGroup}>
        <span className={styles.filterLabel}>Minimum Power</span>
        <select
          className={styles.powerSelect}
          value={minPower}
          onChange={(e) => setMinPower(e.target.value)}
        >
          {POWER_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button className={styles.clearBtn} onClick={clearFilters}>
          Clear All Filters
        </button>
      )}
    </>
  );

  return (
    <section className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.title}>{pageTitle}</h1>
          {paramCity && (
            <p className={styles.subtitle}>
              Find the best EV charging stations in{' '}
              {paramCity.replace(/-/g, ' ')}
            </p>
          )}
        </header>

        {/* Search Input Box */}
        <div className={styles.searchBarContainer}>
          <div className={styles.searchInputWrapper}>
            <Search className={styles.searchIcon} size={20} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search by station name, area, address..."
              value={searchQueryInput}
              onChange={(e) => setSearchQueryInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearchSubmit();
                }
              }}
            />
            {searchQueryInput && (
              <button
                type="button"
                className={styles.searchClearBtn}
                onClick={() => {
                  setSearchQueryInput('');
                  updateSearchQuery('');
                }}
                aria-label="Clear search query"
              >
                <X size={16} />
              </button>
            )}
            <button
              type="button"
              className={styles.searchSubmitBtn}
              onClick={handleSearchSubmit}
            >
              Search
            </button>
          </div>
        </div>

        {/* Active filter tags */}
        {hasActiveFilters && (
          <div className={styles.activeTags}>
            {paramQuery && (
              <span className={styles.tag}>
                &ldquo;{paramQuery}&rdquo;
                <button
                  className={styles.tagRemove}
                  onClick={() => router.push('/search')}
                  aria-label="Remove query filter"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {selectedOperators.map((slug) => {
              const op = OPERATORS.find((o) => o.slug === slug);
              return (
                <span key={slug} className={styles.tag}>
                  {op?.label ?? slug}
                  <button
                    className={styles.tagRemove}
                    onClick={() => toggleOperator(slug)}
                    aria-label={`Remove ${op?.label} filter`}
                  >
                    <X size={12} />
                  </button>
                </span>
              );
            })}
            {selectedChargerTypes.map((type) => (
              <span key={type} className={styles.tag}>
                {type}
                <button
                  className={styles.tagRemove}
                  onClick={() => toggleChargerType(type)}
                  aria-label={`Remove ${type} filter`}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <span className={styles.resultCount}>
            {loading ? (
              'Searching…'
            ) : (
              <>
                Showing <strong>{sortedStations.length}</strong>{' '}
                {sortedStations.length === 1 ? 'station' : 'stations'}
              </>
            )}
          </span>

          <div className={styles.toolbarRight}>
            <div className={styles.viewToggle}>
              <button 
                className={`${styles.toggleBtn} ${viewMode === 'list' ? styles.toggleBtnActive : ''}`}
                onClick={() => setViewMode('list')}
              >
                List
              </button>
              <button 
                className={`${styles.toggleBtn} ${viewMode === 'map' ? styles.toggleBtnActive : ''}`}
                onClick={() => setViewMode('map')}
              >
                Map
              </button>
            </div>

            <select
              className={styles.sortSelect}
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Sort results"
            >
              <option value="relevance">Relevance</option>
              <option value="name-asc">Name A–Z</option>
              <option value="price-low">Price: Low → High</option>
            </select>

            <button
              className={styles.mobileFilterBtn}
              onClick={() => setMobileFiltersOpen(true)}
              aria-label="Open filters"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>
        </div>

        {/* Layout: sidebar + results */}
        <div className={styles.layout}>
          {/* Desktop Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <h2 className={styles.sidebarTitle}>Filters</h2>
              {filterContent}
            </div>
          </aside>

          {/* Mobile Filter Overlay */}
          <div
            className={`${styles.mobileOverlay} ${mobileFiltersOpen ? styles.mobileOverlayOpen : ''}`}
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div
            className={`${styles.mobileSidebar} ${mobileFiltersOpen ? styles.mobileSidebarOpen : ''}`}
          >
            <div className={styles.mobileSidebarHeader}>
              <span className={styles.mobileSidebarTitle}>Filters</span>
              <button
                className={styles.mobileSidebarClose}
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>
            {filterContent}
          </div>

          {/* Results Area */}
          <div className={styles.resultsArea}>
            {loading ? (
              <div className={styles.loading}>
                <div className={styles.spinner} />
                <span className={styles.loadingText}>
                  Searching for stations…
                </span>
              </div>
            ) : sortedStations.length === 0 ? (
              <div className={styles.empty}>
                <Search className={styles.emptyIcon} />
                <h2 className={styles.emptyTitle}>No stations found</h2>
                <p className={styles.emptyText}>
                  Try adjusting your filters or search terms to find more EV
                  charging stations.
                </p>
                <Link href="/" className={styles.emptyBtn}>
                  Back to Home
                  <ArrowRight size={16} />
                </Link>
              </div>
            ) : viewMode === 'map' ? (
              <div className={styles.mapContainer}>
                <InteractiveMap stations={sortedStations} />
              </div>
            ) : (
              <div className={styles.grid}>
                {sortedStations.map((station) => (
                  <StationCard key={station.id} station={station} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Page wrapper with Suspense (needed for useSearchParams) ---- */
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <section className={styles.page}>
          <div className={styles.container}>
            <div className={styles.loading}>
              <div className={styles.spinner} />
              <span className={styles.loadingText}>Loading search…</span>
            </div>
          </div>
        </section>
      }
    >
      <SearchResultsInner />
    </Suspense>
  );
}
