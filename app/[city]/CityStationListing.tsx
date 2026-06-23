'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Building2, Plug, Zap, MapPin, Navigation, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import type { StationWithOperator, OperatorStats } from '@/lib/database.types';
import StationCard from '@/components/StationCard/StationCard';
import InteractiveMap from '@/components/InteractiveMap/InteractiveMap';
import styles from './page.module.css';

interface CityStationListingProps {
  stations: StationWithOperator[];
  cityOperators: OperatorStats[];
  chargerTypes: string[];
  cityName: string;
  areas: string[];
  citySlug: string;
  initialChargerType?: string;
  initialOperator?: string;
}

export default function CityStationListing({
  stations,
  cityOperators,
  chargerTypes,
  cityName,
  areas,
  citySlug,
  initialChargerType = '',
  initialOperator = '',
}: CityStationListingProps) {
  const [selectedOperators, setSelectedOperators] = useState<string[]>(
    initialOperator ? [initialOperator] : []
  );
  const [selectedChargerTypes, setSelectedChargerTypes] = useState<string[]>(
    initialChargerType ? [initialChargerType] : []
  );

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

  // Filter logic
  const filteredStations = stations.filter((station) => {
    // Operator Filter
    if (
      selectedOperators.length > 0 &&
      (!station.operator_slug || !selectedOperators.includes(station.operator_slug))
    ) {
      return false;
    }
    // Charger Type Filter (OR logic)
    if (
      selectedChargerTypes.length > 0 &&
      !station.charger_types.some((t) => selectedChargerTypes.includes(t))
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className={styles.listingLayout}>
      {/* Column 1: Filter Sidebar */}
      <aside className={styles.filterSidebar}>
        <div className={styles.filterCard}>
          <h3 className={styles.filterTitle}>
            <Search size={18} />
            Filter Stations
          </h3>

          {/* Operator Filter */}
          {cityOperators.length > 0 && (
            <div className={styles.filterGroup}>
              <h4 className={styles.filterGroupTitle}>
                <Building2 size={16} />
                Operators
              </h4>
              <div className={styles.filterOptions}>
                {cityOperators.map((op) => (
                  <label key={op.operator_slug} className={styles.filterCheckbox}>
                    <input
                      type="checkbox"
                      checked={selectedOperators.includes(op.operator_slug)}
                      onChange={() => toggleOperator(op.operator_slug)}
                    />
                    <span className={styles.checkmark} />
                    <span className={styles.filterLabel}>
                      {op.operator_name}
                      <span className={styles.filterCount}>({op.station_count})</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Charger Type Filter */}
          {chargerTypes.length > 0 && (
            <div className={styles.filterGroup}>
              <h4 className={styles.filterGroupTitle}>
                <Plug size={16} />
                Charger Type
              </h4>
              <div className={styles.filterOptions}>
                {chargerTypes.map((type) => (
                  <label key={type} className={styles.filterCheckbox}>
                    <input
                      type="checkbox"
                      checked={selectedChargerTypes.includes(type)}
                      onChange={() => toggleChargerType(type)}
                    />
                    <span className={styles.checkmark} />
                    <span className={styles.filterLabel}>{type}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Column 2: Center Listing & Interactive Map */}
      <div className={styles.stationGridArea}>
        {/* Map Header Widget */}
        <div className={styles.mapWidgetWrapper}>
          <InteractiveMap stations={filteredStations} zoom={11} />
        </div>

        <div className={styles.gridHeader}>
          <h2 className={styles.gridTitle}>
            {filteredStations.length} Stations Found in {cityName}
          </h2>
        </div>

        {filteredStations.length > 0 ? (
          <div className={styles.stationGrid}>
            {filteredStations.map((station) => (
              <StationCard key={station.id} station={station} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <Zap size={48} />
            <h3>No Stations Found</h3>
            <p>
              There are currently no listed EV charging stations in {cityName} matching your selected filters.
            </p>
          </div>
        )}
      </div>

      {/* Column 3: Right Sidebar Directory Widgets */}
      <aside className={styles.rightSidebar}>
        {/* Popular Areas Widget */}
        {areas.length > 0 && (
          <div className={styles.rightWidgetCard}>
            <h3 className={styles.widgetTitle}>
              <MapPin size={18} />
              Popular Areas in {cityName}
            </h3>
            <div className={styles.widgetPillList}>
              {areas.map((area) => (
                <button key={area} className={styles.widgetPill} type="button">
                  <Navigation size={12} />
                  {area}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Can't Find Station CTA Widget */}
        <div className={styles.rightWidgetCardCTA}>
          <HelpCircle size={32} className={styles.ctaIcon} />
          <h3 className={styles.ctaTitle}>Can&apos;t find a station?</h3>
          <p className={styles.ctaText}>
            Help the EV community by submitting a new charging station.
          </p>
          <Link href="/submit-station" className={styles.ctaBtn}>
            Submit Station
          </Link>
        </div>

        {/* Top Operators in City Widget */}
        {cityOperators.length > 0 && (
          <div className={styles.rightWidgetCard}>
            <h3 className={styles.widgetTitle}>
              <Building2 size={18} />
              Top Operators in {cityName}
            </h3>
            <ul className={styles.widgetList}>
              {cityOperators.slice(0, 5).map((op) => (
                <li key={op.operator_slug} className={styles.widgetListItem}>
                  <Link href={`/operator/${op.operator_slug}`} className={styles.widgetListLink}>
                    <span className={styles.widgetListLinkName}>{op.operator_name}</span>
                    <span className={styles.widgetListLinkCount}>{op.station_count} stations</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Nearby EVLocator Checklist Widget */}
        <div className={styles.rightWidgetCard}>
          <h3 className={styles.widgetTitle}>
            <CheckCircle2 size={18} />
            Why EVLocator?
          </h3>
          <ul className={styles.checklist}>
            <li className={styles.checklistItem}>
              <span className={styles.checkIcon}>✓</span>
              <span>100% Verified Listings</span>
            </li>
            <li className={styles.checklistItem}>
              <span className={styles.checkIcon}>✓</span>
              <span>Real-time availability status</span>
            </li>
            <li className={styles.checklistItem}>
              <span className={styles.checkIcon}>✓</span>
              <span>Real user reviews &amp; ratings</span>
            </li>
            <li className={styles.checklistItem}>
              <span className={styles.checkIcon}>✓</span>
              <span>One-tap map navigation</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
