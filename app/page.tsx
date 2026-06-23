/* ============================================================
   EVLocator — Homepage (Server Component)
   Fetches data from Supabase and renders the full landing page
   ============================================================ */

import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Navigation,
  MessageSquare,
} from 'lucide-react';

import {
  getRecentStations,
  getAllCities,
  getAllOperators,
  getTotalStationCount,
} from '@/lib/data';

import SearchBar from '@/components/SearchBar/SearchBar';
import StationCard from '@/components/StationCard/StationCard';
import CityCard from '@/components/CityCard/CityCard';
import OperatorCard from '@/components/OperatorCard/OperatorCard';
import StatsBar from '@/components/StatsBar/StatsBar';
import FAQ from '@/components/FAQ/FAQ';

import styles from './page.module.css';

/* ---------- SEO Metadata ---------- */
export const metadata: Metadata = {
  title: 'Find EV Charging Stations Near You | EVLocator',
  description:
    'Find and compare EV charging stations across India. Browse 10,000+ verified chargers in 500+ cities with real-time availability, connector types, pricing, and navigation — all in one place.',
  alternates: {
    canonical: 'https://evlocator.in',
  },
};

/* ---------- FAQ Data ---------- */
const FAQ_ITEMS = [
  {
    question: 'How do I find EV charging stations near me?',
    answer:
      'Use EVLocator\'s search feature to find EV charging stations near your location. You can search by city, area, or specific location. Our directory includes over 10,000 verified charging stations across 500+ cities in India, with real-time availability, connector types, pricing, and step-by-step navigation to help you charge your electric vehicle with ease.',
  },
  {
    question: 'What types of EV chargers are available in India?',
    answer:
      'India has several types of EV chargers available: CCS2 (Combined Charging System) for DC fast charging, Type 2 AC chargers for slower overnight charging, CHAdeMO connectors used by some Japanese-make EVs, and standard AC chargers. CCS2 is the most common fast-charging standard in India, supported by most new electric cars including Tata, MG, Hyundai, and BMW.',
  },
  {
    question: 'How much does EV charging cost in India?',
    answer:
      'EV charging costs in India typically range from ₹10 to ₹25 per kWh depending on the charger type and network operator. DC fast chargers are generally more expensive (₹15–₹25/kWh) compared to AC slow chargers (₹10–₹15/kWh). A full charge for a typical EV with a 40 kWh battery costs between ₹400 and ₹1,000, which is significantly cheaper than refueling a petrol or diesel car.',
  },
  {
    question: 'What is CCS2 charging?',
    answer:
      'CCS2 (Combined Charging System Type 2) is a DC fast-charging standard widely adopted across India and Europe. It supports charging speeds from 50 kW to 350 kW, allowing most EVs to charge from 20% to 80% in just 30–60 minutes. CCS2 is the government-recommended standard in India and is supported by all major EV manufacturers including Tata Motors, MG Motor, Hyundai, and Kia.',
  },
  {
    question: 'How long does it take to charge an electric car?',
    answer:
      'Charging time depends on the charger type and your EV\'s battery size. DC fast chargers (50–150 kW) can charge from 20% to 80% in 30–60 minutes. AC Type 2 chargers (7–22 kW) take 4–8 hours for a full charge, ideal for overnight charging. Home chargers (3.3 kW) typically take 8–12 hours. Factors like battery temperature, state of charge, and vehicle charging limits also affect speed.',
  },
  {
    question: 'Is it safe to charge my EV at public charging stations?',
    answer:
      'Yes, public EV charging stations in India are safe to use. All stations listed on EVLocator are verified and comply with government safety standards. Modern EV chargers have multiple built-in safety features including overcurrent protection, ground fault detection, temperature monitoring, and automatic shutoff. Always use chargers from reputable networks and check for any visible damage before plugging in.',
  },
];

/* ---------- Trust Bar Data ---------- */
const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Verified Stations',
    description:
      'Every station in our directory is verified for accuracy — location, connector types, and pricing.',
  },
  {
    icon: RefreshCw,
    title: 'Real-time Updates',
    description:
      'Station details are regularly updated so you always have the latest availability and pricing info.',
  },
  {
    icon: Navigation,
    title: 'Easy Navigation',
    description:
      'Get turn-by-turn directions to any charging station with one tap from our station pages.',
  },
  {
    icon: MessageSquare,
    title: 'User Reviews',
    description:
      'Read honest reviews from real EV owners to choose the best charging station for your needs.',
  },
];

/* ---------- Schema.org JSON-LD ---------- */
function HomeJsonLd({ totalStations, totalCities }: { totalStations: number; totalCities: number }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'EVLocator',
    url: 'https://evlocator.in',
    description: `Find and compare ${totalStations.toLocaleString('en-IN')}+ EV charging stations across ${totalCities}+ cities in India.`,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://evlocator.in/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/* ==========================================================================
   Page Component
   ========================================================================== */

export default async function HomePage() {
  /* Fetch all data in parallel */
  const [recentStations, cities, operators, totalStations] = await Promise.all([
    getRecentStations(),
    getAllCities(),
    getAllOperators(),
    getTotalStationCount(),
  ]);

  const topCities = cities.slice(0, 6);
  const topOperators = operators.slice(0, 6);

  return (
    <>
      <HomeJsonLd totalStations={totalStations} totalCities={cities.length} />

      {/* ============================================================
          1. Hero Section
          ============================================================ */}
      <section className={styles.hero}>
        <div className={styles.heroDecorLeft} />
        <div className={styles.heroDecorRight} />

        <div className={styles.heroInner}>
          <div className={styles.heroContainer}>
            <div className={styles.heroLeft}>
              <h1 className={styles.heroTitle}>
                Find EV Charging Stations Across India
              </h1>
              <p className={styles.heroSubtitle}>
                Search, compare and navigate to {totalStations.toLocaleString('en-IN')}+ verified
                EV charging stations across {cities.length}+ cities
              </p>
              <div className={styles.heroSearchWrapper}>
                <SearchBar cities={cities} />
              </div>
            </div>
            <div className={styles.heroRight}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ev-hero-illustration.png"
                alt="EV Charging Illustration"
                className={styles.heroIllustration}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. Stats Bar
          ============================================================ */}
      <div className={styles.statsSection}>
        <StatsBar
          totalStations={totalStations}
          totalCities={cities.length}
          totalOperators={operators.length}
        />
      </div>

      {/* ============================================================
          3. Popular Cities
          ============================================================ */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionHeaderLeft}>
              <h2 className={styles.sectionTitle}>Popular Cities</h2>
              <p className={styles.sectionSubtitle}>
                Browse EV charging stations in India&apos;s top cities
              </p>
            </div>
            <Link href="/cities" className={styles.sectionLink}>
              View all cities
              <ArrowRight className={styles.sectionLinkArrow} />
            </Link>
          </div>

          <div className={styles.citiesScroll}>
            {topCities.map((city) => (
              <div key={city.city_slug} className={styles.cityCardWrapper}>
                <CityCard city={city} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          4. Popular Charging Networks
          ============================================================ */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionHeaderLeft}>
              <h2 className={styles.sectionTitle}>Popular Charging Networks</h2>
              <p className={styles.sectionSubtitle}>
                Explore India&apos;s leading EV charging operators
              </p>
            </div>
          </div>

          <div className={styles.operatorsGrid}>
            {topOperators.map((op) => (
              <OperatorCard key={op.operator_slug} operator={op} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          5. Recently Added Stations
          ============================================================ */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionHeaderLeft}>
              <h2 className={styles.sectionTitle}>Recently Added Stations</h2>
              <p className={styles.sectionSubtitle}>
                Newly listed EV charging stations across India
              </p>
            </div>
            <Link href="/stations" className={styles.sectionLink}>
              View all stations
              <ArrowRight className={styles.sectionLinkArrow} />
            </Link>
          </div>

          <div className={styles.stationsGrid}>
            {recentStations.map((station) => (
              <StationCard key={station.id} station={station} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          6. Trust Bar Section
          ============================================================ */}
      <section className={styles.trustSection}>
        <div className={styles.trustInner}>
          <h2 className={styles.trustTitle}>Why Choose EVLocator?</h2>
          <p className={styles.trustSubtitle}>
            India&apos;s most trusted EV charging station directory — accurate, updated, and easy to use.
          </p>

          <div className={styles.trustGrid}>
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={styles.trustItem}>
                  <div className={styles.trustIconWrapper}>
                    <Icon className={styles.trustIcon} />
                  </div>
                  <h3 className={styles.trustItemTitle}>{item.title}</h3>
                  <p className={styles.trustItemDesc}>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          7. SEO Content Block
          ============================================================ */}
      <section className={styles.seoSection}>
        <div className={styles.seoInner}>
          <div className={styles.seoContent}>
            <h2>EV Charging Stations in India — Your Complete Guide</h2>
            <p>
              India is undergoing a massive transformation in the automotive sector, with electric
              vehicles (EVs) rapidly gaining popularity among consumers, fleet operators, and
              businesses alike. As the demand for EVs grows, so does the need for a reliable,
              widespread, and easily accessible EV charging infrastructure. EVLocator is India&apos;s
              comprehensive EV charging station directory, designed to help EV owners find, compare,
              and navigate to charging stations across the country — from metropolitan cities like
              Ahmedabad and Surat to smaller towns in Gujarat and beyond.
            </p>

            <h2>What Is an EV Charging Station?</h2>
            <p>
              An EV charging station (also called an Electric Vehicle Supply Equipment or EVSE) is a
              dedicated facility that supplies electric energy to recharge the batteries of electric
              vehicles. These stations are installed at public locations such as highways, shopping
              malls, parking lots, hotels, and petrol pumps. Unlike traditional petrol or diesel
              pumps, EV chargers deliver electricity through specialized connectors that match your
              vehicle&apos;s charging port. India currently has multiple types of charging stations
              operated by leading networks like Tata Power EZ Charge, Adani, ChargeZone, Statiq,
              and EESL, providing coverage across major highways and urban centers.
            </p>

            <h2>Types of EV Chargers Available in India</h2>
            <p>
              Understanding the different types of EV chargers is essential for planning your
              charging stops efficiently. Here are the main types available at stations listed on
              EVLocator:
            </p>
            <ul>
              <li>
                <strong>CCS2 (Combined Charging System Type 2):</strong> The most popular DC fast-charging
                standard in India. CCS2 chargers deliver power from 50 kW to 350 kW, enabling an 80%
                charge in as little as 30 minutes. Supported by Tata, MG, Hyundai, Kia, and BMW EVs.
              </li>
              <li>
                <strong>Type 2 AC Charger:</strong> A slower AC charging option (7–22 kW) ideal for
                overnight or workplace charging. Most European and Indian-made EVs support Type 2
                connectors for convenient daily top-ups.
              </li>
              <li>
                <strong>CHAdeMO:</strong> A DC fast-charging standard primarily used by Japanese
                manufacturers like Nissan. While less common in India, some stations still offer
                CHAdeMO connectors for compatibility.
              </li>
              <li>
                <strong>Standard AC Charger:</strong> Basic AC chargers (3.3–7 kW) typically found at
                home charging setups and some public locations. These are the slowest but most
                affordable charging option.
              </li>
            </ul>

            <h2>How Much Does EV Charging Cost in India?</h2>
            <p>
              One of the biggest advantages of owning an EV is the significantly lower running cost
              compared to petrol or diesel vehicles. EV charging costs in India typically range from
              ₹10 to ₹25 per kWh, depending on the charger type, operator, and location. A typical
              EV with a 40 kWh battery pack can be fully charged for ₹400 to ₹1,000 — roughly 3 to
              5 times cheaper than fueling a comparable petrol car. Many operators also offer
              subscription plans and loyalty discounts for frequent users. EVLocator displays
              real-time pricing for every station so you can compare costs before you charge.
            </p>

            <h2>How to Find EV Charging Stations Near You</h2>
            <p>
              Finding a nearby EV charging station is simple with EVLocator. Use our search bar to
              look up stations by city, area, or landmark. You can filter results by charger type
              (CCS2, Type 2, CHAdeMO), operator network, power output, and pricing. Each station
              page provides detailed information including the full address, available connectors,
              real-time status (open, closed, or coming soon), amenities, user reviews, and
              one-tap Google Maps navigation.
            </p>
            <p>
              Whether you&apos;re looking for{' '}
              <Link href="/ev-charging-stations-in-ahmedabad">EV charging stations in Ahmedabad</Link>,{' '}
              <Link href="/ev-charging-stations-in-surat">chargers in Surat</Link>,{' '}
              <Link href="/ev-charging-stations-in-vadodara">charging points in Vadodara</Link>, or{' '}
              <Link href="/ev-charging-stations-in-rajkot">stations in Rajkot</Link>, EVLocator has you covered
              with the most comprehensive and up-to-date directory available. Our database covers
              highway chargers, city charging hubs, and even residential charging solutions across
              Gujarat and expanding to all major Indian states.
            </p>

            <h2>Planning a Road Trip with an EV</h2>
            <p>
              Long-distance travel in an EV requires careful planning, and EVLocator makes it easy.
              Browse charging stations along major national highways and expressways to plan your
              route with confidence. We recommend keeping your battery above 20% and identifying
              at least two backup charging stops along your route. With India&apos;s expanding fast-charging
              network — including CCS2 chargers capable of delivering 60 kW to 150 kW — highway EV
              travel is becoming as convenient as traditional refueling. Use EVLocator to find
              stations with amenities like restrooms, food courts, and WiFi so you can relax while
              your vehicle charges.
            </p>

            <h2>The Future of EV Charging in India</h2>
            <p>
              The Indian government has set ambitious targets for electric vehicle adoption under the
              FAME II scheme, with plans to establish over 46,000 public charging stations by 2030.
              Major private players including Tata Power, Adani, Reliance BP, ChargeZone, and
              Statiq are rapidly expanding their networks. Battery swapping stations for two-wheelers
              and three-wheelers are also emerging as a viable alternative. EVLocator is committed to
              listing every verified charging station in India, making it the single most reliable
              resource for EV owners nationwide. Stay charged, stay green — and let EVLocator guide
              your journey.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          8. FAQ Section
          ============================================================ */}
      <section className={styles.faqSection}>
        <div className={styles.faqInner}>
          <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
          <p className={styles.faqSubtitle}>
            Everything you need to know about EV charging in India
          </p>
          <div className={styles.faqWrapper}>
            <FAQ items={FAQ_ITEMS} />
          </div>
        </div>
      </section>
    </>
  );
}
