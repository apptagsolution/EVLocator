/* ============================================================
   EVLocator — City Page (Dynamic Route)
   /ev-charging-stations-in-[city]
   ============================================================ */

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Zap,
  MapPin,
  Building2,
  ShieldCheck,
  ChevronRight,
  Plug,
  BatteryCharging,
  Navigation,
  Search,
  Users,
  Lightbulb,
} from 'lucide-react';

import { getCityBySlug, getAllCitySlugs, getStationsByCity, getAllOperators } from '@/lib/data';
import type { StationWithOperator, OperatorStats } from '@/lib/database.types';
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb';
import StationCard from '@/components/StationCard/StationCard';
import FAQ from '@/components/FAQ/FAQ';
import CityStationListing from './CityStationListing';
import styles from './page.module.css';

/* ============================================================
   Static Params — Pre-render all city pages
   ============================================================ */

export async function generateStaticParams() {
  const slugs = await getAllCitySlugs();
  return slugs.map((slug) => ({ city: `ev-charging-stations-in-${slug}` }));
}

/* ============================================================
   Dynamic Metadata
   ============================================================ */

interface PageProps {
  params: Promise<{ city: string }>;
  searchParams: Promise<{ chargerType?: string; operator?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: cityParam } = await params;
  const prefix = 'ev-charging-stations-in-';
  if (!cityParam.startsWith(prefix)) {
    return { title: 'City Not Found' };
  }
  const citySlug = cityParam.substring(prefix.length);
  const city = await getCityBySlug(citySlug);

  if (!city) {
    return { title: 'City Not Found' };
  }

  const title = `EV Charging Stations in ${city.city_name} (${city.station_count} Stations) | EVLocator`;
  const description = `Find and compare ${city.station_count} EV charging stations in ${city.city_name}, ${city.state}. Search by location, operator, charger type, amenities, and pricing. Verified listings with real-time availability.`;

  return {
    title,
    description,
    keywords: [
      `ev charging stations ${city.city_name}`,
      `ev charger ${city.city_name}`,
      `electric vehicle charging ${city.city_name}`,
      `ev charging points ${city.city_name}`,
      `best ev charging station ${city.city_name}`,
      `fast charging ${city.city_name}`,
      `ev charging station near me ${city.city_name}`,
    ],
    openGraph: {
      title,
      description,
      url: `https://evlocator.in/ev-charging-stations-in-${city.city_slug}`,
      type: 'website',
      siteName: 'EVLocator',
      images: [
        {
          url: city.image_url || '/og-image.png',
          width: 1200,
          height: 630,
          alt: `EV Charging Stations in ${city.city_name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: `https://evlocator.in/ev-charging-stations-in-${city.city_slug}`,
    },
  };
}

/* ============================================================
   Helpers
   ============================================================ */

function extractAreas(stations: StationWithOperator[]): string[] {
  const areaSet = new Set<string>();
  stations.forEach((s) => {
    /* Extract area from address — take the second-last or third-last segment */
    const parts = s.address.split(',').map((p) => p.trim());
    if (parts.length >= 3) {
      areaSet.add(parts[parts.length - 3]);
    } else if (parts.length >= 2) {
      areaSet.add(parts[0]);
    }
  });
  return Array.from(areaSet).slice(0, 12);
}

function getUniqueChargerTypes(stations: StationWithOperator[]): string[] {
  const types = new Set<string>();
  stations.forEach((s) => {
    s.charger_types.forEach((t) => types.add(t));
  });
  return Array.from(types);
}

function getOperatorsForCity(
  stations: StationWithOperator[],
  allOperators: OperatorStats[]
): OperatorStats[] {
  const slugSet = new Set<string>();
  stations.forEach((s) => {
    if (s.operator_slug) slugSet.add(s.operator_slug);
  });
  return allOperators.filter((op) => slugSet.has(op.operator_slug));
}

function countFastChargers(stations: StationWithOperator[]): number {
  return stations.filter(
    (s) =>
      s.charger_types.some((t) =>
        ['CCS2', 'DC Fast', 'CHAdeMO'].includes(t)
      ) || (s.power_kw !== null && s.power_kw >= 50)
  ).length;
}

/* ============================================================
   City Page Component
   ============================================================ */

export default async function CityPage({ params, searchParams }: PageProps) {
  const { city: cityParam } = await params;
  const { chargerType = '', operator = '' } = await searchParams;
  const prefix = 'ev-charging-stations-in-';
  if (!cityParam.startsWith(prefix)) {
    notFound();
  }
  const citySlug = cityParam.substring(prefix.length);

  /* Fetch data in parallel */
  const [city, stations, allOperators] = await Promise.all([
    getCityBySlug(citySlug),
    getStationsByCity(citySlug),
    getAllOperators(),
  ]);

  if (!city) {
    notFound();
  }

  const cityName = city.city_name;
  const areas = extractAreas(stations);
  const chargerTypes = getUniqueChargerTypes(stations);
  const cityOperators = getOperatorsForCity(stations, allOperators);
  const fastChargerCount = countFastChargers(stations);
  const operatorCount = cityOperators.length;

  /* Breadcrumb items */
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: city.state, href: `/ev-charging-stations-in-gujarat` },
    { label: cityName },
  ];

  /* FAQ items */
  const faqItems = [
    {
      question: `Where can I charge my EV in ${cityName}?`,
      answer: `${cityName} has ${city.station_count} EV charging stations spread across various areas including ${areas.slice(0, 3).join(', ')}${areas.length > 3 ? ' and more' : ''}. You can find both AC slow chargers and DC fast chargers across the city. Use EVLocator to find the nearest charging station to your location, check real-time availability, and get directions.`,
    },
    {
      question: `Which is the best EV charging station in ${cityName}?`,
      answer: `The best EV charging station in ${cityName} depends on your needs — whether you prioritize fast charging speed, convenient location, or additional amenities. EVLocator lists all ${city.station_count} stations with detailed information including charger types, power output, pricing, and user reviews to help you choose the best option.`,
    },
    {
      question: `How many EV charging stations are in ${cityName}?`,
      answer: `There are currently ${city.station_count} EV charging stations in ${cityName}, ${city.state}. This includes ${fastChargerCount} fast charging stations (DC Fast, CCS2, CHAdeMO) and AC charging stations. The network is continuously expanding with new stations being added regularly.`,
    },
    {
      question: `Which EV charging networks operate in ${cityName}?`,
      answer: `${cityName} is served by ${operatorCount} EV charging networks${cityOperators.length > 0 ? `, including ${cityOperators.slice(0, 4).map((op) => op.operator_name).join(', ')}` : ''}. Each network offers different pricing, charger types, and membership plans. EVLocator helps you compare all operators in one place.`,
    },
    {
      question: `Are there 24-hour charging stations in ${cityName}?`,
      answer: `Yes, many EV charging stations in ${cityName} operate 24/7, making it convenient to charge your electric vehicle at any time. Check individual station pages on EVLocator for specific operating hours, availability status, and contact details before visiting.`,
    },
  ];

  /* Schema.org ItemList JSON-LD */
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `EV Charging Stations in ${cityName}`,
    description: `Complete list of ${city.station_count} EV charging stations in ${cityName}, ${city.state}`,
    numberOfItems: stations.length,
    itemListElement: stations.map((station, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'EvChargingStation' as const,
        name: station.name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: station.address,
          addressLocality: cityName,
          addressRegion: city.state,
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: station.lat,
          longitude: station.lng,
        },
        url: `https://evlocator.in/charging-station/${station.slug}`,
      },
    })),
  };

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <div className={styles.page}>
        {/* ============================================================
            Section 1: Breadcrumb
            ============================================================ */}
        <div className={styles.container}>
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* ============================================================
            Section 2: Hero Header
            ============================================================ */}
        <section className={styles.heroSection}>
          <div className={styles.heroBackground}>
            <div className={styles.heroBgOrb1} />
            <div className={styles.heroBgOrb2} />
          </div>
          <div className={`${styles.container} ${styles.heroContent}`}>
            <div className={styles.heroTextBlock}>
              <div className={styles.heroBadge}>
                <Zap size={14} />
                <span>{city.state} — EV Charging Directory</span>
              </div>
              <h1 className={styles.heroTitle}>
                EV Charging Stations in{' '}
                <span className={styles.heroTitleHighlight}>{cityName}</span>
              </h1>
              <p className={styles.heroDescription}>
                Find and compare <strong>{city.station_count} EV charging stations</strong> in{' '}
                {cityName}. Search by location, operator, charger type, and amenities.
              </p>
            </div>

            {/* Stats Row */}
            <div className={styles.statsRow}>
              <div className={styles.statCard}>
                <div className={styles.statIconWrap}>
                  <Zap size={22} />
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{city.station_count}</span>
                  <span className={styles.statLabel}>Stations</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIconWrap}>
                  <Building2 size={22} />
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{operatorCount}</span>
                  <span className={styles.statLabel}>Operators</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIconWrap}>
                  <BatteryCharging size={22} />
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{fastChargerCount}</span>
                  <span className={styles.statLabel}>Fast Chargers</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIconWrap}>
                  <ShieldCheck size={22} />
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>100%</span>
                  <span className={styles.statLabel}>Verified</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            Section 3: Popular Areas
            ============================================================ */}
        {areas.length > 0 && (
          <section className={styles.areasSection}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle}>
                <MapPin size={22} className={styles.sectionTitleIcon} />
                Popular Areas in {cityName}
              </h2>
              <div className={styles.areaPills}>
                {areas.map((area) => (
                  <button key={area} className={styles.areaPill} type="button">
                    <Navigation size={14} />
                    {area}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            Section 4: Station Listing
            ============================================================ */}
        <section className={styles.listingSection}>
          <div className={styles.container}>
            <CityStationListing
              stations={stations}
              cityOperators={cityOperators}
              chargerTypes={chargerTypes}
              cityName={cityName}
              areas={areas}
              citySlug={citySlug}
              initialChargerType={chargerType}
              initialOperator={operator}
            />
          </div>
        </section>

        {/* ============================================================
            Section 5: SEO Content Block
            ============================================================ */}
        <section className={styles.seoSection}>
          <div className={styles.container}>
            <div className={styles.seoContent}>
              <h2 className={styles.seoTitle}>
                <Search size={24} className={styles.seoTitleIcon} />
                Finding EV Charging Stations in {cityName}
              </h2>
              <p>
                {cityName} is rapidly embracing the electric vehicle revolution, and finding a reliable EV
                charging station has never been easier. With {city.station_count} verified charging stations
                across the city, {cityName} offers an extensive network for electric vehicle owners. Whether
                you drive a Tata Nexon EV, MG ZS EV, Hyundai Kona Electric, or any other electric car, you
                will find a compatible charging point conveniently located near you.
              </p>
              <p>
                The EV charging infrastructure in {cityName} has grown significantly in recent years, driven
                by both government initiatives and private operators investing in the city&apos;s green
                mobility future. From shopping malls to office complexes, petrol pumps to residential
                societies, charging stations are now available at locations you visit every day. EVLocator
                provides comprehensive and up-to-date listings to help you plan your charging stops
                efficiently.
              </p>

              <h2 className={styles.seoTitle}>
                <MapPin size={24} className={styles.seoTitleIcon} />
                Best Areas for EV Charging in {cityName}
              </h2>
              <p>
                {cityName}&apos;s EV charging stations are strategically distributed across key areas of the city.
                {areas.length > 0
                  ? ` Popular areas with charging infrastructure include ${areas.slice(0, 5).join(', ')} and more. `
                  : ' '}
                Major commercial hubs, highway entry/exit points, and shopping centres tend to have the highest
                concentration of chargers. Many stations are located near busy intersections and arterial roads,
                making them easy to access during your daily commute or longer road trips.
              </p>
              <p>
                For residents of {cityName}, home charging remains the most convenient option for daily commuting.
                However, for top-up charges or longer journeys, public charging stations are invaluable. We
                recommend bookmarking the stations nearest to your regular routes. Fast charging stations, which
                can charge your EV battery to 80% in 30–60 minutes, are ideal when you need a quick top-up
                during errands or road trips from {cityName} to other cities in {city.state}.
              </p>

              <h2 className={styles.seoTitle}>
                <Building2 size={24} className={styles.seoTitleIcon} />
                EV Charging Operators &amp; Networks in {cityName}
              </h2>
              <p>
                {cityName} is served by {operatorCount} different EV charging networks
                {cityOperators.length > 0
                  ? `, including ${cityOperators.map((op) => op.operator_name).join(', ')}`
                  : ''}
                . Each operator offers unique advantages — some focus on ultra-fast DC charging for
                quick turnaround, while others provide affordable AC charging suitable for longer parking
                durations at malls or workplaces.
              </p>
              <p>
                Understanding the different networks helps you choose the right station for your needs.
                Most operators offer mobile apps for locating stations, checking availability, and making
                payments. Some offer subscription plans that can significantly reduce your per-kWh charging
                cost. EVLocator aggregates information from all major networks, so you can compare pricing,
                charger types, power output, and user ratings in one place — making it the ultimate EV
                charging companion for {cityName} drivers.
              </p>

              <h2 className={styles.seoTitle}>
                <Lightbulb size={24} className={styles.seoTitleIcon} />
                Tips for EV Charging in {cityName}
              </h2>
              <p>
                To make the most of your EV charging experience in {cityName}, consider these practical tips.
                First, always check the station&apos;s real-time availability on EVLocator before heading out —
                this saves you time and avoids disappointment at busy stations. Second, plan your charging around
                your schedule: use fast chargers (50 kW+) when you need a quick charge, and AC chargers when
                you have more time, such as during shopping or dining.
              </p>
              <p>
                Keep your EV&apos;s charging cable (for Type 2 AC stations) in your vehicle at all times.
                Many public stations in {cityName} support CCS2 fast charging, which is the most common DC
                connector for modern EVs in India. If you&apos;re new to EV ownership, familiarize yourself with
                your car&apos;s compatible charger types and maximum charging speed. EVLocator displays charger
                compatibility information for every listed station, ensuring you always pull up to the right
                charger.
              </p>
              <p>
                The best time to charge at public stations in {cityName} is typically during off-peak hours —
                early morning or late evening — when stations are less crowded and some operators even offer
                lower rates. For daily commuters, establishing a routine charging schedule can help you maintain
                optimal battery health while ensuring your EV is always road-ready. As {cityName}&apos;s EV
                infrastructure continues to expand, the convenience and accessibility of charging will only
                improve, making electric mobility an increasingly attractive choice for city residents.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            Section 6: Top Operators in City
            ============================================================ */}
        {cityOperators.length > 0 && (
          <section className={styles.operatorsSection}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle}>
                <Building2 size={22} className={styles.sectionTitleIcon} />
                Top EV Charging Operators in {cityName}
              </h2>
              <div className={styles.operatorGrid}>
                {cityOperators.map((op) => (
                  <Link
                    key={op.operator_slug}
                    href={`/operator/${op.operator_slug}`}
                    className={styles.operatorCard}
                  >
                    <div className={styles.operatorLogo}>
                      <Plug size={28} />
                    </div>
                    <div className={styles.operatorInfo}>
                      <h3 className={styles.operatorName}>{op.operator_name}</h3>
                      {op.description && (
                        <p className={styles.operatorDesc}>{op.description}</p>
                      )}
                    </div>
                    <div className={styles.operatorStats}>
                      <div className={styles.operatorStat}>
                        <Zap size={15} />
                        <span className={styles.operatorStatValue}>{op.station_count}</span>
                        <span className={styles.operatorStatLabel}>Stations</span>
                      </div>
                      <div className={styles.operatorStatSep} />
                      <div className={styles.operatorStat}>
                        <MapPin size={15} />
                        <span className={styles.operatorStatValue}>{op.city_count}</span>
                        <span className={styles.operatorStatLabel}>Cities</span>
                      </div>
                    </div>
                    <span className={styles.operatorCta}>
                      View Stations <ChevronRight size={16} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            Section 7: FAQ Section
            ============================================================ */}
        <section className={styles.faqSection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>
              <Users size={22} className={styles.sectionTitleIcon} />
              Frequently Asked Questions — EV Charging in {cityName}
            </h2>
            <p className={styles.sectionSubtitle}>
              Get answers to the most common questions about EV charging infrastructure in {cityName}.
            </p>
            <FAQ items={faqItems} />
          </div>
        </section>
      </div>
    </>
  );
}
