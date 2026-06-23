/* ============================================================
   Operator Detail Page — Server Component
   Dynamic route: /operator/[slug]
   ============================================================ */

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Zap,
  MapPin,
  Building2,
  ExternalLink,
  Globe,
} from 'lucide-react';
import {
  getOperatorBySlug,
  getAllOperatorSlugs,
  getStationsByOperator,
} from '@/lib/data';
import StationCard from '@/components/StationCard/StationCard';
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb';
import FAQ from '@/components/FAQ/FAQ';
import styles from './page.module.css';

/* ---- Types ---- */
interface OperatorPageProps {
  params: Promise<{ slug: string }>;
}

/* ---- generateStaticParams ---- */
export async function generateStaticParams() {
  const slugs = await getAllOperatorSlugs();
  return slugs.map((slug) => ({ slug }));
}

/* ---- generateMetadata ---- */
export async function generateMetadata({
  params,
}: OperatorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const operator = await getOperatorBySlug(slug);

  if (!operator) {
    return { title: 'Operator Not Found' };
  }

  return {
    title: `${operator.operator_name} EV Charging Stations`,
    description:
      operator.description ||
      `Find all ${operator.operator_name} EV charging stations across India. View locations, charger types, pricing and more on EVLocator.`,
    openGraph: {
      title: `${operator.operator_name} EV Charging Stations | EVLocator`,
      description: `Browse ${operator.station_count} ${operator.operator_name} charging stations across ${operator.city_count} cities in India.`,
    },
  };
}

/* ---- FAQ Data ---- */
function getOperatorFAQs(name: string, stationCount: number, cityCount: number) {
  return [
    {
      question: `How many ${name} charging stations are listed on EVLocator?`,
      answer: `EVLocator currently lists ${stationCount} ${name} charging stations across ${cityCount} cities in India. We regularly update our directory to include new stations.`,
    },
    {
      question: `What charger types does ${name} offer?`,
      answer: `${name} stations typically offer a mix of CCS2, Type 2, and DC Fast chargers. Specific charger types vary by location — check individual station pages for exact details.`,
    },
    {
      question: `How do I find a ${name} station near me?`,
      answer: `You can browse all ${name} stations on this page, or use the EVLocator search feature to find stations by city or area. Each station listing includes the full address and directions.`,
    },
    {
      question: `Is the pricing information for ${name} stations accurate?`,
      answer: `We do our best to keep pricing up to date, but rates may change. We recommend checking the ${name} app or website for the latest pricing at specific stations.`,
    },
    {
      question: `Can I submit a missing ${name} station?`,
      answer: `Yes! If you know of a ${name} station that isn't listed on EVLocator, you can submit it through our Submit Station page. Our team will review and add it to the directory.`,
    },
  ];
}

/* ---- Page Component ---- */
export default async function OperatorPage({ params }: OperatorPageProps) {
  const { slug } = await params;
  const operator = await getOperatorBySlug(slug);

  if (!operator) {
    notFound();
  }

  const stations = await getStationsByOperator(slug);

  /* Schema.org JSON-LD */
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: operator.operator_name,
    description: operator.description || `${operator.operator_name} EV charging network in India`,
    url: operator.website || `https://evlocator.in/operator/${slug}`,
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Operators', href: '/search' },
    { label: operator.operator_name },
  ];

  const faqs = getOperatorFAQs(
    operator.operator_name,
    operator.station_count,
    operator.city_count
  );

  /* Unique cities from stations */
  const uniqueCities = new Set(stations.map((s) => s.city_slug));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className={styles.page}>
        <div className={styles.container}>
          {/* Breadcrumb */}
          <Breadcrumb items={breadcrumbItems} />

          {/* Hero Header */}
          <div className={styles.hero}>
            <div className={styles.heroContent}>
              <span className={styles.heroBadge}>
                <Building2 size={14} />
                Charging Network
              </span>

              <h1 className={styles.operatorName}>
                {operator.operator_name}
              </h1>

              {operator.description && (
                <p className={styles.operatorDesc}>{operator.description}</p>
              )}

              <div className={styles.heroMeta}>
                <div className={styles.heroMetaItem}>
                  <div className={styles.heroMetaIcon}>
                    <Zap size={18} />
                  </div>
                  <div>
                    <span className={styles.heroMetaValue}>
                      {operator.station_count}
                    </span>
                    Stations
                  </div>
                </div>

                <div className={styles.heroMetaItem}>
                  <div className={styles.heroMetaIcon}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className={styles.heroMetaValue}>
                      {operator.city_count}
                    </span>
                    Cities
                  </div>
                </div>
              </div>

              {operator.website && (
                <a
                  href={operator.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.websiteLink}
                >
                  <Globe size={16} />
                  Visit Website
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          {/* Stats Cards */}
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>
                {operator.station_count}
              </span>
              <span className={styles.statLabel}>Total Stations</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>
                {operator.city_count}
              </span>
              <span className={styles.statLabel}>Cities Covered</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>
                {uniqueCities.size}
              </span>
              <span className={styles.statLabel}>Active Cities</span>
            </div>
          </div>

          {/* Station Listing */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>
                All {operator.operator_name} Stations
              </h2>
              <span className={styles.sectionCount}>
                {stations.length}{' '}
                {stations.length === 1 ? 'station' : 'stations'} found
              </span>
            </div>

            {stations.length > 0 ? (
              <div className={styles.grid}>
                {stations.map((station) => (
                  <StationCard key={station.id} station={station} />
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <Zap className={styles.emptyIcon} />
                <p className={styles.emptyText}>
                  No stations found for {operator.operator_name} yet. Check back
                  soon!
                </p>
              </div>
            )}
          </div>

          {/* FAQ Section */}
          <div className={styles.faqSection}>
            <h2 className={styles.faqTitle}>
              Frequently Asked Questions about {operator.operator_name}
            </h2>
            <FAQ items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
