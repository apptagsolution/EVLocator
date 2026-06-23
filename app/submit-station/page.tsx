/* ============================================================
   Submit Station Page — Client Component
   Form to submit a new EV charging station
   ============================================================ */
'use client';

import { useState, FormEvent } from 'react';
import {
  MapPin,
  Zap,
  Send,
  CheckCircle,
  AlertCircle,
  Navigation,
  Coffee,
} from 'lucide-react';
import { getSupabaseBrowserClient } from '@/lib/supabase';
import styles from './page.module.css';

/* ---- Constants ---- */
const OPERATORS = [
  'Tata Power',
  'ChargeZone',
  'Statiq',
  'Ather Grid',
  'bp Pulse',
  'Jio-bp',
  'Other',
];

const STATES = [
  'Gujarat',
  'Maharashtra',
  'Delhi',
  'Karnataka',
  'Tamil Nadu',
  'Telangana',
  'Rajasthan',
  'Uttar Pradesh',
  'Madhya Pradesh',
  'Kerala',
  'West Bengal',
  'Punjab',
  'Haryana',
  'Andhra Pradesh',
  'Bihar',
  'Odisha',
  'Goa',
  'Uttarakhand',
  'Himachal Pradesh',
  'Jharkhand',
  'Chhattisgarh',
  'Assam',
  'Jammu & Kashmir',
  'Chandigarh',
  'Puducherry',
];

const CHARGER_TYPES = ['CCS2', 'Type 2', 'DC Fast', 'CHAdeMO', 'AC'];
const AMENITIES = [
  'Parking',
  'Restroom',
  'Cafe',
  'WiFi',
  'Security',
  'Convenience Store',
];

export default function SubmitStationPage() {
  /* Form fields */
  const [name, setName] = useState('');
  const [operator, setOperator] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Gujarat');
  const [chargerTypes, setChargerTypes] = useState<string[]>([]);
  const [powerKw, setPowerKw] = useState('');
  const [pricePerKwh, setPricePerKwh] = useState('');
  const [openingHours, setOpeningHours] = useState('');
  const [amenities, setAmenities] = useState<string[]>([]);
  const [submitterEmail, setSubmitterEmail] = useState('');
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);

  /* UI state */
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [locating, setLocating] = useState(false);

  /* Toggle helpers */
  const toggleCharger = (type: string) => {
    setChargerTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleAmenity = (amenity: string) => {
    setAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity]
    );
  };

  /* Geolocation */
  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude);
        setLng(pos.coords.longitude);
        setLocating(false);
      },
      () => {
        setError('Unable to get your location. Please allow location access.');
        setLocating(false);
      }
    );
  };

  /* Submit handler */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    /* Basic validation */
    if (!name.trim() || !address.trim() || !city.trim()) {
      setError('Please fill in all required fields (Name, Address, City).');
      return;
    }

    setSubmitting(true);
    const supabase = getSupabaseBrowserClient() as any;

    const { error: dbError } = await supabase
      .from('station_submissions')
      .insert({
        name: name.trim(),
        address: address.trim(),
        city: city.trim(),
        state,
        lat,
        lng,
        phone: null,
        operator: operator || null,
        charger_types: chargerTypes,
        power_kw: powerKw ? Number(powerKw) : null,
        price_per_kwh: pricePerKwh ? Number(pricePerKwh) : null,
        opening_hours: openingHours || null,
        amenities,
        submitter_email: submitterEmail || null,
      });

    if (dbError) {
      console.error('Submission error:', dbError);
      setError(
        dbError.message || 'Something went wrong. Please try again later.'
      );
      setSubmitting(false);
      return;
    }

    setSubmitting(false);
    setSubmitted(true);
  };

  /* ---- Success State ---- */
  if (submitted) {
    return (
      <section className={styles.page}>
        <div className={styles.container}>
          <div className={styles.successCard}>
            <div className={styles.successIcon}>
              <CheckCircle size={40} />
            </div>
            <h2 className={styles.successTitle}>
              Station Submitted Successfully!
            </h2>
            <p className={styles.successText}>
              Thank you for contributing to the EVLocator community! Our team
              will review your submission and add it to the directory within
              24-48 hours.
            </p>
            <button
              className={styles.successBtn}
              onClick={() => {
                setSubmitted(false);
                setName('');
                setOperator('');
                setAddress('');
                setCity('');
                setState('Gujarat');
                setChargerTypes([]);
                setPowerKw('');
                setPricePerKwh('');
                setOpeningHours('');
                setAmenities([]);
                setSubmitterEmail('');
                setLat(null);
                setLng(null);
              }}
            >
              Submit Another Station
            </button>
          </div>
        </div>
      </section>
    );
  }

  /* ---- Form ---- */
  return (
    <section className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <span className={styles.badge}>
            <MapPin size={14} />
            Community Powered
          </span>
          <h1 className={styles.title}>Submit a Charging Station</h1>
          <p className={styles.subtitle}>
            Know of an EV charging station not listed on EVLocator? Help fellow
            EV drivers by adding it to our directory.
          </p>
        </header>

        {/* Form Card */}
        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2 className={styles.formHeaderTitle}>Station Details</h2>
            <p className={styles.formHeaderText}>
              Fields marked with * are required
            </p>
          </div>

          <form className={styles.formBody} onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
              {/* Error Message */}
              {error && (
                <div className={styles.errorMsg}>
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              {/* Station Name */}
              <div className={styles.field}>
                <label className={styles.label}>
                  Station Name<span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="e.g. Tata Power EZ Charge — SG Highway"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              {/* Operator */}
              <div className={styles.field}>
                <label className={styles.label}>Operator</label>
                <select
                  className={styles.select}
                  value={operator}
                  onChange={(e) => setOperator(e.target.value)}
                >
                  <option value="">Select Operator</option>
                  {OPERATORS.map((op) => (
                    <option key={op} value={op}>
                      {op}
                    </option>
                  ))}
                </select>
              </div>

              {/* Address */}
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label className={styles.label}>
                  Address<span className={styles.required}>*</span>
                </label>
                <textarea
                  className={styles.textarea}
                  placeholder="Full address including landmarks"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              {/* City */}
              <div className={styles.field}>
                <label className={styles.label}>
                  City<span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="e.g. Ahmedabad"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>

              {/* State */}
              <div className={styles.field}>
                <label className={styles.label}>State</label>
                <select
                  className={styles.select}
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                >
                  {STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label className={styles.label}>Location Coordinates</label>
                <button
                  type="button"
                  className={styles.locationBtn}
                  onClick={useCurrentLocation}
                  disabled={locating}
                >
                  <Navigation size={16} />
                  {locating ? 'Getting location…' : 'Use Current Location'}
                </button>
                {lat !== null && lng !== null && (
                  <span className={styles.locationText}>
                    <CheckCircle size={14} />
                    Location captured: {lat.toFixed(6)}, {lng.toFixed(6)}
                  </span>
                )}
              </div>

              {/* Section Divider — Charger Details */}
              <div className={styles.sectionDivider}>
                <span className={styles.sectionLabel}>
                  <Zap size={18} className={styles.sectionLabelIcon} />
                  Charger Details
                </span>
              </div>

              {/* Charger Types */}
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label className={styles.label}>Charger Types</label>
                <div className={styles.checkboxGroup}>
                  {CHARGER_TYPES.map((type) => (
                    <label
                      key={type}
                      className={`${styles.checkboxLabel} ${
                        chargerTypes.includes(type)
                          ? styles.checkboxLabelActive
                          : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={chargerTypes.includes(type)}
                        onChange={() => toggleCharger(type)}
                      />
                      <span
                        className={`${styles.checkmark} ${
                          chargerTypes.includes(type)
                            ? styles.checkmarkActive
                            : ''
                        }`}
                      >
                        {chargerTypes.includes(type) && (
                          <CheckCircle size={14} />
                        )}
                      </span>
                      {type}
                    </label>
                  ))}
                </div>
              </div>

              {/* Power kW */}
              <div className={styles.field}>
                <label className={styles.label}>Power (kW)</label>
                <input
                  type="number"
                  className={styles.input}
                  placeholder="e.g. 50"
                  min="0"
                  value={powerKw}
                  onChange={(e) => setPowerKw(e.target.value)}
                />
              </div>

              {/* Price per kWh */}
              <div className={styles.field}>
                <label className={styles.label}>Price per kWh (₹)</label>
                <input
                  type="number"
                  className={styles.input}
                  placeholder="e.g. 15"
                  min="0"
                  step="0.01"
                  value={pricePerKwh}
                  onChange={(e) => setPricePerKwh(e.target.value)}
                />
              </div>

              {/* Opening Hours */}
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label className={styles.label}>Opening Hours</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="e.g. 24/7 or 6:00 AM – 11:00 PM"
                  value={openingHours}
                  onChange={(e) => setOpeningHours(e.target.value)}
                />
              </div>

              {/* Section Divider — Amenities */}
              <div className={styles.sectionDivider}>
                <span className={styles.sectionLabel}>
                  <Coffee size={18} className={styles.sectionLabelIcon} />
                  Amenities
                </span>
              </div>

              {/* Amenities */}
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label className={styles.label}>Available Amenities</label>
                <div className={styles.checkboxGroup}>
                  {AMENITIES.map((amenity) => (
                    <label
                      key={amenity}
                      className={`${styles.checkboxLabel} ${
                        amenities.includes(amenity)
                          ? styles.checkboxLabelActive
                          : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={amenities.includes(amenity)}
                        onChange={() => toggleAmenity(amenity)}
                      />
                      <span
                        className={`${styles.checkmark} ${
                          amenities.includes(amenity)
                            ? styles.checkmarkActive
                            : ''
                        }`}
                      >
                        {amenities.includes(amenity) && (
                          <CheckCircle size={14} />
                        )}
                      </span>
                      {amenity}
                    </label>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label className={styles.label}>Your Email</label>
                <input
                  type="email"
                  className={styles.input}
                  placeholder="your.email@example.com (optional)"
                  value={submitterEmail}
                  onChange={(e) => setSubmitterEmail(e.target.value)}
                />
              </div>

              {/* Submit Button */}
              <div className={styles.submitRow}>
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className={styles.submitSpinner} />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Submit Station
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
