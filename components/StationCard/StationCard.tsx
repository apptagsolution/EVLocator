/* ============================================================
   StationCard — Premium EV Charging Station Card
   ============================================================ */
'use client';

import Link from 'next/link';
import { Zap, MapPin, IndianRupee, ArrowRight, Star } from 'lucide-react';
import type { StationWithOperator } from '@/lib/database.types';
import {
  getChargerColor,
  getStatusInfo,
  formatPower,
  formatPrice,
  formatDistance,
} from '@/lib/utils';
import styles from './StationCard.module.css';

interface StationCardProps {
  station: StationWithOperator;
  distance?: number;
}

export default function StationCard({ station, distance }: StationCardProps) {
  const statusInfo = getStatusInfo(station.status);

  const statusClass =
    station.status === 'open'
      ? styles.statusOpen
      : station.status === 'closed'
        ? styles.statusClosed
        : styles.statusComingSoon;

  return (
    <article className={styles.card}>
      <Link
        href={`/charging-station/${station.slug}`}
        className={styles.cardLink}
        aria-label={`View details for ${station.name}`}
      >
        {/* Image Placeholder */}
        <div className={styles.imageArea}>
          <Zap className={styles.zapIcon} />

          {/* Status Badge */}
          <span className={`${styles.statusBadge} ${statusClass}`}>
            {statusInfo.label}
          </span>

          {/* Featured Badge */}
          {station.is_featured && (
            <span className={styles.featuredBadge}>
              <Star style={{ width: 12, height: 12, fill: '#F59E0B' }} />
              Featured
            </span>
          )}
        </div>

        {/* Body */}
        <div className={styles.body}>
          <h3 className={styles.stationName}>{station.name}</h3>

          <p className={styles.address}>
            <MapPin style={{ width: 14, height: 14, display: 'inline', verticalAlign: 'text-bottom', marginRight: 4 }} />
            {station.address}
          </p>

          {station.operator && (
            <span className={styles.operatorName}>
              {station.operator.name}
            </span>
          )}

          {/* Charger Type Badges */}
          {station.charger_types.length > 0 && (
            <div className={styles.chargerTypes}>
              {station.charger_types.map((type) => (
                <span
                  key={type}
                  className={styles.chargerBadge}
                  style={{ backgroundColor: getChargerColor(type) }}
                >
                  {type}
                </span>
              ))}
            </div>
          )}

          {/* Power + Price Row */}
          <div className={styles.infoRow}>
            {station.power_kw && (
              <span className={styles.infoItem}>
                <Zap className={styles.infoIcon} />
                {formatPower(station.power_kw)}
              </span>
            )}

            {station.power_kw && station.price_per_kwh && (
              <span className={styles.separator} />
            )}

            {station.price_per_kwh && (
              <span className={styles.infoItem}>
                <IndianRupee className={styles.infoIcon} />
                {formatPrice(station.price_per_kwh)}
              </span>
            )}
          </div>

          {/* Distance */}
          {distance !== undefined && (
            <span className={styles.distanceBadge}>
              <MapPin style={{ width: 14, height: 14 }} />
              {formatDistance(distance)}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <span className={styles.viewButton}>
            View Details
            <ArrowRight style={{ width: 16, height: 16 }} />
          </span>
        </div>
      </Link>
    </article>
  );
}
