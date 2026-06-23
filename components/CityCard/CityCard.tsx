/* ============================================================
   CityCard — City Directory Card
   ============================================================ */

import Link from 'next/link';
import { MapPin, Zap, ArrowRight, Building2 } from 'lucide-react';
import type { CityStats } from '@/lib/database.types';
import styles from './CityCard.module.css';

interface CityCardProps {
  city: CityStats;
}

export default function CityCard({ city }: CityCardProps) {
  return (
    <article className={styles.card}>
      <Link
        href={`/city/${city.city_slug}`}
        className={styles.cardLink}
        aria-label={`Browse EV charging stations in ${city.city_name}`}
      >
        {/* Image Area */}
        <div className={styles.imageArea}>
          <Building2 className={styles.placeholderIcon} />

          {/* Station Count Badge */}
          <span className={styles.stationCount}>
            <Zap className={styles.stationCountIcon} />
            {city.station_count} stations
          </span>

          {/* Overlay */}
          <div className={styles.overlay}>
            <h3 className={styles.cityName}>{city.city_name}</h3>
            <p className={styles.stateName}>{city.state}</p>
          </div>
        </div>

        {/* Bottom Info Bar */}
        <div className={styles.infoBar}>
          <span className={styles.infoItem}>
            <MapPin className={styles.infoItemIcon} />
            {city.operator_count} networks
          </span>
          <span className={styles.infoItem}>
            <Zap className={styles.infoItemIcon} />
            {city.fast_charger_count} fast chargers
          </span>
          <ArrowRight className={styles.arrow} />
        </div>
      </Link>
    </article>
  );
}
