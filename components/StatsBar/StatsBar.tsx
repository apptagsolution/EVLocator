/* ============================================================
   StatsBar — Statistics Display Bar
   ============================================================ */

import { Fragment } from 'react';
import { Zap, MapPin, Building2, Plug } from 'lucide-react';
import styles from './StatsBar.module.css';

interface StatsBarProps {
  totalStations: number;
  totalCities: number;
  totalOperators: number;
  totalChargerTypes?: number;
}

export default function StatsBar({
  totalStations,
  totalCities,
  totalOperators,
  totalChargerTypes = 5,
}: StatsBarProps) {
  const stats = [
    {
      icon: <Zap className={styles.statIcon} />,
      value: totalStations.toLocaleString('en-IN'),
      label: 'Charging Stations',
    },
    {
      icon: <MapPin className={styles.statIcon} />,
      value: totalCities.toLocaleString('en-IN'),
      label: 'Cities Covered',
    },
    {
      icon: <Building2 className={styles.statIcon} />,
      value: totalOperators.toLocaleString('en-IN'),
      label: 'Charging Networks',
    },
    {
      icon: <Plug className={styles.statIcon} />,
      value: totalChargerTypes.toLocaleString('en-IN'),
      label: 'Charger Types',
    },
  ];

  return (
    <div className={styles.bar}>
      {stats.map((stat, index) => (
        <Fragment key={stat.label}>
          <div className={styles.statItem}>
            <div className={styles.iconWrapper}>{stat.icon}</div>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </div>
          {index < stats.length - 1 && <div className={styles.divider} />}
        </Fragment>
      ))}
    </div>
  );
}
