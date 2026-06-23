'use client';

import { useState, useCallback } from 'react';
import {
  Search,
  MapPin,
  ChevronDown,
  Zap,
  Gauge,
  Clock,
  X,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import type { OperatorStats, StationFilters } from '@/lib/database.types';
import styles from './FilterSidebar.module.css';

interface FilterSidebarProps {
  operators: OperatorStats[];
  selectedFilters: StationFilters;
  onFilterChange: (filters: StationFilters) => void;
}

const CHARGER_TYPES = ['CCS2', 'Type 2', 'DC Fast', 'CHAdeMO', 'AC'];

const RADIUS_OPTIONS = [
  { value: '5', label: '5 km' },
  { value: '10', label: '10 km' },
  { value: '25', label: '25 km' },
  { value: '50', label: '50 km' },
];

const POWER_OPTIONS = [
  { value: '', label: 'Any Power' },
  { value: '22', label: '22 kW+' },
  { value: '50', label: '50 kW+' },
  { value: '100', label: '100 kW+' },
];

interface CollapsibleState {
  location: boolean;
  radius: boolean;
  operator: boolean;
  chargerType: boolean;
  power: boolean;
  status: boolean;
}

export default function FilterSidebar({
  operators,
  selectedFilters,
  onFilterChange,
}: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<CollapsibleState>({
    location: false,
    radius: false,
    operator: false,
    chargerType: false,
    power: false,
    status: false,
  });

  /* Local filter state for editing before apply (mobile) */
  const [localFilters, setLocalFilters] =
    useState<StationFilters>(selectedFilters);

  const toggleSection = useCallback((key: keyof CollapsibleState) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const updateFilter = useCallback(
    (patch: Partial<StationFilters>) => {
      const next = { ...localFilters, ...patch };
      setLocalFilters(next);
      /* On desktop, apply immediately */
      if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
        onFilterChange(next);
      }
    },
    [localFilters, onFilterChange]
  );

  const handleOperatorToggle = useCallback(
    (operatorSlug: string) => {
      const current = localFilters.operator || '';
      let next: string;

      if (current === operatorSlug) {
        next = '';
      } else {
        next = operatorSlug;
      }

      updateFilter({ operator: next || undefined });
    },
    [localFilters.operator, updateFilter]
  );

  const handleChargerToggle = useCallback(
    (type: string) => {
      const current = localFilters.chargerType || '';
      let next: string;

      if (current === type) {
        next = '';
      } else {
        next = type;
      }

      updateFilter({ chargerType: next || undefined });
    },
    [localFilters.chargerType, updateFilter]
  );

  const clearAll = useCallback(() => {
    const empty: StationFilters = {};
    setLocalFilters(empty);
    onFilterChange(empty);
  }, [onFilterChange]);

  const applyMobile = useCallback(() => {
    onFilterChange(localFilters);
    setMobileOpen(false);
  }, [localFilters, onFilterChange]);

  const hasActiveFilters =
    localFilters.query ||
    localFilters.operator ||
    localFilters.chargerType ||
    localFilters.minPower ||
    localFilters.status;

  const sidebarContent = (
    <div className={styles.content}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerTitle}>
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={clearAll}
          >
            <RotateCcw size={14} />
            Clear All
          </button>
        )}
      </div>

      {/* Section: Search Location */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection('location')}
          aria-expanded={!collapsed.location}
        >
          <div className={styles.sectionTitle}>
            <MapPin size={16} />
            Search Location
          </div>
          <ChevronDown
            size={16}
            className={`${styles.sectionChevron} ${
              collapsed.location ? '' : styles.sectionChevronOpen
            }`}
          />
        </button>
        {!collapsed.location && (
          <div className={styles.sectionBody}>
            <div className={styles.inputWrapper}>
              <Search size={16} className={styles.inputIcon} />
              <input
                type="text"
                className={styles.input}
                placeholder="Search area..."
                value={localFilters.query || ''}
                onChange={(e) =>
                  updateFilter({ query: e.target.value || undefined })
                }
              />
            </div>
          </div>
        )}
      </div>

      {/* Section: Radius */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection('radius')}
          aria-expanded={!collapsed.radius}
        >
          <div className={styles.sectionTitle}>
            <MapPin size={16} />
            Radius
          </div>
          <ChevronDown
            size={16}
            className={`${styles.sectionChevron} ${
              collapsed.radius ? '' : styles.sectionChevronOpen
            }`}
          />
        </button>
        {!collapsed.radius && (
          <div className={styles.sectionBody}>
            <div className={styles.radiusGroup}>
              {RADIUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`${styles.radiusBtn} ${
                    localFilters.city === opt.value ? styles.radiusBtnActive : ''
                  }`}
                  onClick={() =>
                    updateFilter({
                      city:
                        localFilters.city === opt.value
                          ? undefined
                          : opt.value,
                    })
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Section: Operator */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection('operator')}
          aria-expanded={!collapsed.operator}
        >
          <div className={styles.sectionTitle}>
            <Zap size={16} />
            Operator
          </div>
          <ChevronDown
            size={16}
            className={`${styles.sectionChevron} ${
              collapsed.operator ? '' : styles.sectionChevronOpen
            }`}
          />
        </button>
        {!collapsed.operator && (
          <div className={styles.sectionBody}>
            <div className={styles.checkboxList}>
              {operators.map((op) => (
                <label key={op.operator_slug} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={localFilters.operator === op.operator_slug}
                    onChange={() => handleOperatorToggle(op.operator_slug)}
                  />
                  <span className={styles.checkboxCustom} />
                  <span className={styles.checkboxText}>
                    {op.operator_name}
                  </span>
                  <span className={styles.checkboxCount}>
                    {op.station_count}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Section: Charger Type */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection('chargerType')}
          aria-expanded={!collapsed.chargerType}
        >
          <div className={styles.sectionTitle}>
            <Zap size={16} />
            Charger Type
          </div>
          <ChevronDown
            size={16}
            className={`${styles.sectionChevron} ${
              collapsed.chargerType ? '' : styles.sectionChevronOpen
            }`}
          />
        </button>
        {!collapsed.chargerType && (
          <div className={styles.sectionBody}>
            <div className={styles.checkboxList}>
              {CHARGER_TYPES.map((type) => (
                <label key={type} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={localFilters.chargerType === type}
                    onChange={() => handleChargerToggle(type)}
                  />
                  <span className={styles.checkboxCustom} />
                  <span className={styles.checkboxText}>{type}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Section: Power */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection('power')}
          aria-expanded={!collapsed.power}
        >
          <div className={styles.sectionTitle}>
            <Gauge size={16} />
            Power
          </div>
          <ChevronDown
            size={16}
            className={`${styles.sectionChevron} ${
              collapsed.power ? '' : styles.sectionChevronOpen
            }`}
          />
        </button>
        {!collapsed.power && (
          <div className={styles.sectionBody}>
            <div className={styles.selectWrapper}>
              <select
                className={styles.select}
                value={localFilters.minPower?.toString() || ''}
                onChange={(e) =>
                  updateFilter({
                    minPower: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  })
                }
              >
                {POWER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className={styles.selectChevron} />
            </div>
          </div>
        )}
      </div>

      {/* Section: Status */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection('status')}
          aria-expanded={!collapsed.status}
        >
          <div className={styles.sectionTitle}>
            <Clock size={16} />
            Status
          </div>
          <ChevronDown
            size={16}
            className={`${styles.sectionChevron} ${
              collapsed.status ? '' : styles.sectionChevronOpen
            }`}
          />
        </button>
        {!collapsed.status && (
          <div className={styles.sectionBody}>
            <label className={styles.toggleLabel}>
              <span className={styles.toggleText}>Open Now only</span>
              <button
                type="button"
                className={`${styles.toggle} ${
                  localFilters.status === 'open' ? styles.toggleActive : ''
                }`}
                role="switch"
                aria-checked={localFilters.status === 'open'}
                onClick={() =>
                  updateFilter({
                    status:
                      localFilters.status === 'open' ? undefined : 'open',
                  })
                }
              >
                <span className={styles.toggleKnob} />
              </button>
            </label>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile trigger button */}
      <button
        type="button"
        className={styles.mobileTrigger}
        onClick={() => {
          setLocalFilters(selectedFilters);
          setMobileOpen(true);
        }}
      >
        <SlidersHorizontal size={18} />
        Filters
        {hasActiveFilters && <span className={styles.badge} />}
      </button>

      {/* Desktop sidebar */}
      <aside className={styles.sidebar}>{sidebarContent}</aside>

      {/* Mobile panel (overlay) */}
      {mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)}>
          <div
            className={styles.mobilePanel}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.mobileHeader}>
              <h3 className={styles.mobileTitle}>Filters</h3>
              <button
                type="button"
                className={styles.mobileClose}
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>

            <div className={styles.mobileBody}>{sidebarContent}</div>

            <div className={styles.mobileFooter}>
              <button
                type="button"
                className={styles.applyBtn}
                onClick={applyMobile}
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
