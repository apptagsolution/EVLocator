'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, ChevronDown, Zap } from 'lucide-react';
import type { CityStats } from '@/lib/database.types';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  cities: CityStats[];
}

const CHARGER_TYPES = [
  { value: '', label: 'All Types' },
  { value: 'CCS2', label: 'CCS2' },
  { value: 'Type 2', label: 'Type 2' },
  { value: 'DC Fast', label: 'DC Fast' },
  { value: 'CHAdeMO', label: 'CHAdeMO' },
  { value: 'AC', label: 'AC' },
];

type TabKey = 'city' | 'location';

export default function SearchBar({ cities }: SearchBarProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>('city');
  const [selectedCity, setSelectedCity] = useState('');
  const [chargerType, setChargerType] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (activeTab === 'city') {
      const queryParams = new URLSearchParams();
      if (chargerType) {
        queryParams.set('chargerType', chargerType);
      }
      const queryString = queryParams.toString();
      const suffix = queryString ? `?${queryString}` : '';

      if (selectedCity) {
        router.push(`/ev-charging-stations-in-${selectedCity}${suffix}`);
      } else {
        router.push(`/search${suffix}`);
      }
    } else {
      const params = new URLSearchParams();
      if (locationQuery.trim()) {
        params.set('query', locationQuery.trim());
      }
      const queryString = params.toString();
      router.push(`/search${queryString ? `?${queryString}` : ''}`);
    }
  };

  return (
    <div className={styles.wrapper}>
      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${activeTab === 'city' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('city')}
        >
          <MapPin size={16} />
          Search by City
        </button>
        <button
          type="button"
          className={`${styles.tab} ${activeTab === 'location' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('location')}
        >
          <Search size={16} />
          Search by Location
        </button>
      </div>

      {/* Form */}
      <form className={styles.form} onSubmit={handleSubmit}>
        {activeTab === 'city' ? (
          <div className={styles.fields}>
            {/* City Select */}
            <div className={styles.fieldGroup}>
              <label className={styles.label} htmlFor="search-city">
                City
              </label>
              <div className={styles.selectWrapper}>
                <MapPin size={18} className={styles.fieldIcon} />
                <select
                  id="search-city"
                  className={styles.select}
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  <option value="">Select a city</option>
                  {cities.map((city) => (
                    <option key={city.city_slug} value={city.city_slug}>
                      {city.city_name} ({city.station_count} stations)
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className={styles.chevron} />
              </div>
            </div>

            {/* Charger Type Select */}
            <div className={styles.fieldGroup}>
              <label className={styles.label} htmlFor="search-charger">
                Charger Type
              </label>
              <div className={styles.selectWrapper}>
                <Zap size={18} className={styles.fieldIcon} />
                <select
                  id="search-charger"
                  className={styles.select}
                  value={chargerType}
                  onChange={(e) => setChargerType(e.target.value)}
                >
                  {CHARGER_TYPES.map((ct) => (
                    <option key={ct.value} value={ct.value}>
                      {ct.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className={styles.chevron} />
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.fields}>
            {/* Location Input */}
            <div className={styles.fieldGroupFull}>
              <label className={styles.label} htmlFor="search-location">
                Location
              </label>
              <div className={styles.inputWrapper}>
                <Search size={18} className={styles.fieldIcon} />
                <input
                  id="search-location"
                  type="text"
                  className={styles.input}
                  placeholder="Enter address, landmark, or area..."
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        <button type="submit" className={styles.submitBtn}>
          <Search size={18} />
          Search Stations
        </button>
      </form>
    </div>
  );
}
