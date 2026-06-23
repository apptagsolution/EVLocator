/* ============================================================
   OperatorCard — Operator Directory Card
   ============================================================ */

import Link from 'next/link';
import Image from 'next/image';
import { Zap, MapPin, Building2 } from 'lucide-react';
import type { OperatorStats } from '@/lib/database.types';
import styles from './OperatorCard.module.css';

interface OperatorCardProps {
  operator: OperatorStats;
}

export default function OperatorCard({ operator }: OperatorCardProps) {
  return (
    <article className={styles.card}>
      <Link
        href={`/operator/${operator.operator_slug}`}
        className={styles.cardLink}
        aria-label={`View ${operator.operator_name} charging stations`}
      >
        {/* Logo */}
        <div className={styles.logo}>
          {operator.logo_url ? (
            <Image
              src={operator.logo_url}
              alt={`${operator.operator_name} logo`}
              width={64}
              height={64}
              className={styles.logoImage}
            />
          ) : (
            <Building2 className={styles.logoIcon} />
          )}
        </div>

        {/* Info */}
        <div className={styles.info}>
          <h3 className={styles.operatorName}>{operator.operator_name}</h3>
          {operator.description && (
            <p className={styles.description}>{operator.description}</p>
          )}
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          <span className={styles.stat}>
            <Zap className={styles.statIcon} />
            <span className={styles.statValue}>{operator.station_count}</span>
            stations
          </span>
          <span className={styles.statSeparator} />
          <span className={styles.stat}>
            <MapPin className={styles.statIcon} />
            <span className={styles.statValue}>{operator.city_count}</span>
            cities
          </span>
        </div>
      </Link>
    </article>
  );
}
