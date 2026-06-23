/* ============================================================
   EVLocator — Station Detail Page
   /charging-station/[slug]
   Server Component with generateStaticParams
   ============================================================ */

import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  MapPin,
  Phone,
  Globe,
  Clock,
  Navigation,
  Star,
  Zap,
  Shield,
  Car,
  Wifi,
  Coffee,
  ParkingSquare,
  ChevronRight,
  Heart,
  Share2,
  DoorOpen,
  CheckCircle2,
  Plug,
} from 'lucide-react';
import {
  getStationBySlug,
  getAllStationSlugs,
  getNearbyStations,
} from '@/lib/data';
import {
  formatPrice,
  formatPower,
  formatDate,
  getChargerColor,
  getStatusInfo,
  generateStars,
} from '@/lib/utils';
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb';
import StationCard from '@/components/StationCard/StationCard';
import ReviewCard from '@/components/ReviewCard/ReviewCard';
import FAQ from '@/components/FAQ/FAQ';
import styles from './page.module.css';

/* ─────────────────────── Static Generation ─────────────────────── */

export async function generateStaticParams() {
  const slugs = await getAllStationSlugs();
  return slugs.map((slug) => ({ slug }));
}

/* ─────────────────────── Dynamic Metadata ─────────────────────── */

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const station = await getStationBySlug(slug);

  if (!station) {
    return { title: 'Station Not Found | EVLocator' };
  }

  const cityName = station.city_slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    title: `${station.name} - EV Charging Station in ${cityName} | EVLocator`,
    description: `Find EV charging at ${station.name}, ${station.address}. ${station.charger_types.join(', ')} chargers available. ${formatPower(station.power_kw)} power. Check availability, pricing, and reviews on EVLocator.`,
    openGraph: {
      title: `${station.name} - EV Charging Station in ${cityName}`,
      description: `${station.charger_types.join(', ')} chargers • ${formatPower(station.power_kw)} • ${formatPrice(station.price_per_kwh)}`,
      type: 'website',
    },
  };
}

/* ─────────────────────── Amenity Icon Map ─────────────────────── */

const AMENITY_CONFIG: Record<string, { icon: React.ElementType; label: string }> = {
  parking: { icon: ParkingSquare, label: 'Parking' },
  restroom: { icon: DoorOpen, label: 'Restroom' },
  cafe: { icon: Coffee, label: 'Café' },
  wifi: { icon: Wifi, label: 'Wi-Fi' },
  security: { icon: Shield, label: 'Security' },
  waiting_area: { icon: Car, label: 'Waiting Area' },
};

/* ─────────────────────── Main Page Component ─────────────────────── */

export default async function StationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const station = await getStationBySlug(slug);

  if (!station) {
    notFound();
  }

  const nearbyStations = await getNearbyStations(
    station.lat,
    station.lng,
    station.slug,
    4
  );

  const statusInfo = getStatusInfo(station.status);

  const cityName = station.city_slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const avgRating = station.avg_rating ?? 0;
  const reviewCount = station.review_count ?? 0;
  const stars = generateStars(avgRating);

  /* ── Rating Distribution (compute from reviews) ── */
  const ratingDistribution = [5, 4, 3, 2, 1].map((level) => ({
    level,
    count: station.reviews.filter((r) => Math.round(r.rating) === level).length,
  }));

  /* ── Station-specific FAQs ── */
  const faqItems = [
    {
      question: `What charger types are available at ${station.name}?`,
      answer: `${station.name} offers ${station.charger_types.join(', ')} charger${station.charger_types.length > 1 ? 's' : ''} with a maximum power output of ${formatPower(station.power_kw)}.`,
    },
    {
      question: `What are the charging rates at ${station.name}?`,
      answer: station.price_per_kwh
        ? `The charging rate at ${station.name} is ${formatPrice(station.price_per_kwh)}. Pricing may vary based on charger type and time of day.`
        : `Please contact ${station.name} directly for current pricing information.`,
    },
    {
      question: `What are the opening hours of ${station.name}?`,
      answer: station.opening_hours
        ? `${station.name} is ${station.opening_hours}. We recommend confirming hours before your visit.`
        : `Opening hours information is not currently available. Please contact the station directly.`,
    },
    {
      question: `How do I get to ${station.name}?`,
      answer: `${station.name} is located at ${station.address}. You can use the "Get Directions" button on this page to open Google Maps navigation directly to the station.`,
    },
    {
      question: `What amenities are available at ${station.name}?`,
      answer:
        station.amenities.length > 0
          ? `Available amenities include: ${station.amenities.map((a) => AMENITY_CONFIG[a]?.label ?? a).join(', ')}.`
          : `Amenity information is not currently listed. The station may still offer nearby facilities.`,
    },
  ];

  /* ── Schema.org JSON-LD ── */
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: station.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: station.address,
      addressLocality: cityName,
      addressRegion: station.state,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: station.lat,
      longitude: station.lng,
    },
    telephone: station.phone || undefined,
    url: station.website || undefined,
    ...(avgRating > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: avgRating.toFixed(1),
            reviewCount: reviewCount,
            bestRating: '5',
            worstRating: '1',
          },
        }
      : {}),
    openingHours: station.opening_hours || undefined,
    image: station.images?.[0] || undefined,
  };

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`;

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className={styles.main}>
        <div className={styles.container}>
          {/* ─────── 1. Breadcrumb ─────── */}
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: cityName, href: `/ev-charging-stations-in-${station.city_slug}` },
              { label: station.name },
            ]}
          />

          {/* ─────── 2. Station Header ─────── */}
          <section className={styles.headerSection}>
            <div className={styles.headerTop}>
              <div className={styles.headerInfo}>
                <div className={styles.titleRow}>
                  <h1 className={styles.stationName}>{station.name}</h1>
                  {station.is_verified && (
                    <span className={styles.verifiedBadge}>
                      <CheckCircle2 size={16} />
                      Verified
                    </span>
                  )}
                </div>

                {station.operator && (
                  <p className={styles.operatorName}>
                    by {station.operator.name}
                  </p>
                )}

                <div className={styles.headerMeta}>
                  {/* Status Badge */}
                  <span
                    className={styles.statusBadge}
                    style={{ backgroundColor: statusInfo.color }}
                  >
                    {statusInfo.label}
                  </span>

                  {/* Rating */}
                  {avgRating > 0 && (
                    <div className={styles.ratingInline}>
                      <div className={styles.starsRow}>
                        {stars.map((star, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={
                              star === 'full'
                                ? styles.starFull
                                : star === 'half'
                                  ? styles.starHalf
                                  : styles.starEmpty
                            }
                          />
                        ))}
                      </div>
                      <span className={styles.ratingText}>
                        {avgRating.toFixed(1)} ({reviewCount} review
                        {reviewCount !== 1 ? 's' : ''})
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* ─────── 3. Image Gallery ─────── */}
          <section className={styles.gallerySection}>
            <div className={styles.heroImage}>
              {station.images && station.images.length > 0 ? (
                <div className={styles.imageCarousel}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={station.images[0]}
                    alt={`${station.name} EV Charging Station`}
                    className={styles.galleryImg}
                  />
                </div>
              ) : (
                <div className={styles.imagePlaceholder}>
                  <div className={styles.placeholderContent}>
                    <Zap size={56} className={styles.placeholderIcon} />
                    <span className={styles.placeholderText}>
                      Station Image
                    </span>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ─────── 4. Quick Actions Row ─────── */}
          <section className={styles.quickActions}>
            {station.phone && (
              <a href={`tel:${station.phone}`} className={styles.actionBtn}>
                <Phone size={18} />
                <span>Call</span>
              </a>
            )}
            {station.website && (
              <a
                href={station.website}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.actionBtn}
              >
                <Globe size={18} />
                <span>Website</span>
              </a>
            )}
            <button type="button" className={styles.actionBtn}>
              <Heart size={18} />
              <span>Save</span>
            </button>
            <button type="button" className={styles.actionBtn}>
              <Share2 size={18} />
              <span>Share</span>
            </button>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
            >
              <Navigation size={18} />
              <span>Directions</span>
            </a>
          </section>

          {/* ─────── 5. Info Grid ─────── */}
          <section className={styles.infoGrid}>
            {/* Left Column: Station Information */}
            <div className={styles.infoCard}>
              <h2 className={styles.sectionTitle}>
                <Zap size={20} className={styles.sectionIcon} />
                Station Information
              </h2>

              <div className={styles.infoList}>
                {station.operator && (
                  <div className={styles.infoItem}>
                    <div className={styles.infoLabel}>
                      <Plug size={16} />
                      Operator
                    </div>
                    <div className={styles.infoValue}>
                      {station.operator.name}
                    </div>
                  </div>
                )}

                <div className={styles.infoItem}>
                  <div className={styles.infoLabel}>
                    <MapPin size={16} />
                    Address
                  </div>
                  <div className={styles.infoValue}>{station.address}</div>
                </div>

                {station.phone && (
                  <div className={styles.infoItem}>
                    <div className={styles.infoLabel}>
                      <Phone size={16} />
                      Phone
                    </div>
                    <div className={styles.infoValue}>
                      <a href={`tel:${station.phone}`} className={styles.infoLink}>
                        {station.phone}
                      </a>
                    </div>
                  </div>
                )}

                {station.website && (
                  <div className={styles.infoItem}>
                    <div className={styles.infoLabel}>
                      <Globe size={16} />
                      Website
                    </div>
                    <div className={styles.infoValue}>
                      <a
                        href={station.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.infoLink}
                      >
                        Visit Website
                      </a>
                    </div>
                  </div>
                )}

                {station.opening_hours && (
                  <div className={styles.infoItem}>
                    <div className={styles.infoLabel}>
                      <Clock size={16} />
                      Opening Hours
                    </div>
                    <div className={styles.infoValue}>
                      {station.opening_hours}
                    </div>
                  </div>
                )}

                <div className={styles.infoItem}>
                  <div className={styles.infoLabel}>
                    <Zap size={16} />
                    Total Connectors
                  </div>
                  <div className={styles.infoValue}>
                    {station.total_connectors}
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoLabel}>
                    <Shield size={16} />
                    Status
                  </div>
                  <div className={styles.infoValue}>
                    {station.is_verified ? (
                      <span className={styles.verifiedInline}>
                        <CheckCircle2 size={14} /> Verified Station
                      </span>
                    ) : (
                      'Unverified'
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Charger Types */}
            <div className={styles.infoCard}>
              <h2 className={styles.sectionTitle}>
                <Zap size={20} className={styles.sectionIcon} />
                Charger Types
              </h2>

              <div className={styles.chargerList}>
                {station.charger_types.map((type) => {
                  const color = getChargerColor(type);
                  return (
                    <div key={type} className={styles.chargerCard}>
                      <div className={styles.chargerHeader}>
                        <span
                          className={styles.chargerIndicator}
                          style={{ backgroundColor: color }}
                        />
                        <h3 className={styles.chargerName}>{type}</h3>
                      </div>
                      <div className={styles.chargerDetails}>
                        <span className={styles.chargerPower}>
                          <Zap size={14} />
                          {formatPower(station.power_kw)}
                        </span>
                        {station.price_per_kwh && (
                          <span className={styles.chargerPrice}>
                            {formatPrice(station.price_per_kwh)}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ─────── 6. Location Map ─────── */}
          <section className={styles.mapSection}>
            <h2 className={styles.sectionTitle}>
              <MapPin size={20} className={styles.sectionIcon} />
              Location
            </h2>

            <div className={styles.mapCard}>
              <iframe
                src={`https://maps.google.com/maps?q=${station.lat},${station.lng}&z=15&output=embed`}
                width="100%"
                height="300"
                style={{ border: 0, borderBottom: '2px solid #16A34A', display: 'block' }}
                allowFullScreen
                loading="lazy"
                title={`${station.name} Location Map`}
              />

              <div className={styles.mapFooter}>
                <p className={styles.mapAddress}>
                  <MapPin size={16} />
                  {station.address}
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directionsBtn}
                >
                  <Navigation size={16} />
                  Get Directions
                </a>
              </div>
            </div>
          </section>

          {/* ─────── 7. Amenities Grid ─────── */}
          {station.amenities.length > 0 && (
            <section className={styles.amenitiesSection}>
              <h2 className={styles.sectionTitle}>
                <Coffee size={20} className={styles.sectionIcon} />
                Amenities
              </h2>

              <div className={styles.amenitiesGrid}>
                {station.amenities.map((amenity) => {
                  const config = AMENITY_CONFIG[amenity];
                  if (!config) return null;
                  const IconComponent = config.icon;
                  return (
                    <div key={amenity} className={styles.amenityCard}>
                      <div className={styles.amenityIcon}>
                        <IconComponent size={24} />
                      </div>
                      <span className={styles.amenityLabel}>{config.label}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ─────── 8. Reviews Section ─────── */}
          <section className={styles.reviewsSection}>
            <h2 className={styles.sectionTitle}>
              <Star size={20} className={styles.sectionIcon} />
              Reviews & Ratings
            </h2>

            {reviewCount > 0 ? (
              <div className={styles.reviewsContainer}>
                {/* Rating Summary */}
                <div className={styles.ratingSummary}>
                  <div className={styles.ratingSummaryLeft}>
                    <span className={styles.ratingBig}>
                      {avgRating.toFixed(1)}
                    </span>
                    <div className={styles.ratingBigStars}>
                      {stars.map((star, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={
                            star === 'full'
                              ? styles.starFull
                              : star === 'half'
                                ? styles.starHalf
                                : styles.starEmpty
                          }
                        />
                      ))}
                    </div>
                    <span className={styles.ratingCount}>
                      {reviewCount} review{reviewCount !== 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className={styles.ratingSummaryRight}>
                    {ratingDistribution.map(({ level, count }) => (
                      <div key={level} className={styles.ratingBar}>
                        <span className={styles.ratingBarLabel}>{level}</span>
                        <Star size={12} className={styles.starFull} />
                        <div className={styles.ratingBarTrack}>
                          <div
                            className={styles.ratingBarFill}
                            style={{
                              width: `${reviewCount > 0 ? (count / reviewCount) * 100 : 0}%`,
                            }}
                          />
                        </div>
                        <span className={styles.ratingBarCount}>{count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review Cards */}
                <div className={styles.reviewsList}>
                  {station.reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              </div>
            ) : (
              <div className={styles.noReviews}>
                <Star size={40} className={styles.noReviewsIcon} />
                <h3 className={styles.noReviewsTitle}>No reviews yet</h3>
                <p className={styles.noReviewsText}>
                  Be the first to review {station.name}!
                </p>
              </div>
            )}
          </section>

          {/* ─────── 9. Nearby Stations ─────── */}
          {nearbyStations.length > 0 && (
            <section className={styles.nearbySection}>
              <h2 className={styles.sectionTitle}>
                <MapPin size={20} className={styles.sectionIcon} />
                Nearby Charging Stations
              </h2>

              <div className={styles.nearbyScroll}>
                {nearbyStations.map((nearby) => (
                  <div key={nearby.slug} className={styles.nearbyCardWrapper}>
                    <StationCard
                      station={nearby}
                      distance={(nearby as typeof nearby & { distance?: number }).distance}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ─────── 10. FAQ Section ─────── */}
          <section className={styles.faqSection}>
            <h2 className={styles.sectionTitle}>
              <ChevronRight size={20} className={styles.sectionIcon} />
              Frequently Asked Questions
            </h2>
            <FAQ items={faqItems} />
          </section>
        </div>
      </main>
    </>
  );
}
