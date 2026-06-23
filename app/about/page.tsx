/* ============================================================
   About Page — Static Server Component
   ============================================================ */

import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Zap,
  MapPin,
  Search,
  ArrowRight,
  Shield,
  Users,
  Target,
  Globe,
  Eye,
  Heart,
  Compass,
  GitCompareArrows,
  Navigation,
} from 'lucide-react';
import styles from './page.module.css';

/* ---- SEO Metadata ---- */
export const metadata: Metadata = {
  title: 'About EVLocator',
  description:
    "Learn about EVLocator — India's comprehensive EV charging station directory. Our mission is to make electric vehicle charging accessible and hassle-free for every Indian EV driver.",
  openGraph: {
    title: 'About EVLocator — EV Charging Station Directory for India',
    description:
      "Discover EVLocator's mission to map every EV charging station in India. Browse, compare, and navigate to your nearest charger.",
  },
};

/* ---- Schema.org JSON-LD ---- */
const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About EVLocator',
  description:
    "India's comprehensive EV charging station directory helping drivers find, compare, and navigate to charging stations.",
  url: 'https://evlocator.in/about',
  mainEntity: {
    '@type': 'Organization',
    name: 'EVLocator',
    url: 'https://evlocator.in',
    description:
      "India's most comprehensive EV charging station directory.",
  },
};

/* ---- Page Component ---- */
export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <section className={styles.page}>
        <div className={styles.container}>
          {/* Hero Section */}
          <header className={styles.hero}>
            <span className={styles.heroBadge}>
              <Zap size={14} />
              About Us
            </span>
            <h1 className={styles.heroTitle}>
              Powering India&apos;s{' '}
              <span className={styles.heroTitleGreen}>EV Revolution</span>
            </h1>
            <p className={styles.heroText}>
              EVLocator is India&apos;s comprehensive EV charging station
              directory. We&apos;re on a mission to make finding and using
              electric vehicle charging stations as easy as finding a petrol
              pump — so every EV driver can charge with confidence.
            </p>
          </header>

          {/* Mission Cards */}
          <div className={styles.missionSection}>
            <div className={styles.missionGrid}>
              <div className={styles.missionCard}>
                <div className={styles.missionIcon}>
                  <Target size={28} />
                </div>
                <h2 className={styles.missionTitle}>Our Mission</h2>
                <p className={styles.missionText}>
                  To map every EV charging station across India and provide
                  drivers with accurate, up-to-date information about charger
                  types, pricing, availability, and amenities — eliminating
                  range anxiety for good.
                </p>
              </div>

              <div className={styles.missionCard}>
                <div className={styles.missionIcon}>
                  <Eye size={28} />
                </div>
                <h2 className={styles.missionTitle}>Our Vision</h2>
                <p className={styles.missionText}>
                  A future where every Indian city has easily accessible EV
                  charging infrastructure, and every driver can confidently
                  switch to electric — knowing they&apos;ll always find a
                  charger nearby.
                </p>
              </div>

              <div className={styles.missionCard}>
                <div className={styles.missionIcon}>
                  <Heart size={28} />
                </div>
                <h2 className={styles.missionTitle}>Community First</h2>
                <p className={styles.missionText}>
                  EVLocator is built with and for the EV community. Anyone can
                  submit new stations, leave reviews, and help keep information
                  accurate — together we&apos;re building India&apos;s most
                  reliable charging directory.
                </p>
              </div>

              <div className={styles.missionCard}>
                <div className={styles.missionIcon}>
                  <Globe size={28} />
                </div>
                <h2 className={styles.missionTitle}>Sustainability</h2>
                <p className={styles.missionText}>
                  By making EV charging more accessible, we&apos;re
                  contributing to India&apos;s green mobility goals. Every
                  charge powered by our directory is a step toward cleaner air
                  and a sustainable future.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className={styles.statsSection}>
            <h2 className={styles.statsSectionTitle}>
              EVLocator by the Numbers
            </h2>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>500+</span>
                <span className={styles.statLabel}>Charging Stations</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Cities Covered</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>15+</span>
                <span className={styles.statLabel}>Operators Listed</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>10K+</span>
                <span className={styles.statLabel}>Monthly Searches</span>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div className={styles.howSection}>
            <h2 className={styles.sectionTitle}>How EVLocator Works</h2>
            <p className={styles.sectionSubtitle}>
              Finding your next EV charge is as simple as 1-2-3
            </p>

            <div className={styles.steps}>
              <div className={styles.step}>
                <div className={styles.stepIcon}>
                  <Search size={28} />
                </div>
                <div className={styles.stepNumber}>1</div>
                <h3 className={styles.stepTitle}>Search</h3>
                <p className={styles.stepText}>
                  Search by city, operator, or charger type. Filter results by
                  power rating, pricing, and amenities to find the perfect
                  station for your needs.
                </p>
              </div>

              <div className={styles.step}>
                <div className={styles.stepIcon}>
                  <GitCompareArrows size={28} />
                </div>
                <div className={styles.stepNumber}>2</div>
                <h3 className={styles.stepTitle}>Compare</h3>
                <p className={styles.stepText}>
                  View detailed station information including charger types,
                  power output, pricing, opening hours, and available amenities.
                  Read community reviews to choose wisely.
                </p>
              </div>

              <div className={styles.step}>
                <div className={styles.stepIcon}>
                  <Navigation size={28} />
                </div>
                <div className={styles.stepNumber}>3</div>
                <h3 className={styles.stepTitle}>Navigate</h3>
                <p className={styles.stepText}>
                  Get directions to your chosen station with a single tap. View
                  the station on Google Maps and navigate there with confidence
                  — no range anxiety.
                </p>
              </div>
            </div>
          </div>

          {/* Trust Section */}
          <div className={styles.trustSection}>
            <h2 className={styles.sectionTitle} style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              Why Trust EVLocator?
            </h2>
            <div className={styles.trustGrid}>
              <div className={styles.trustCard}>
                <div className={styles.trustIcon}>
                  <Shield size={28} />
                </div>
                <h3 className={styles.trustTitle}>Verified Data</h3>
                <p className={styles.trustText}>
                  Every station listing is reviewed and verified by our team.
                  Community members help keep information accurate and current.
                </p>
              </div>

              <div className={styles.trustCard}>
                <div className={styles.trustIcon}>
                  <Users size={28} />
                </div>
                <h3 className={styles.trustTitle}>Community Driven</h3>
                <p className={styles.trustText}>
                  Built by EV enthusiasts, for EV drivers. Our community
                  submits new stations, writes reviews, and keeps data
                  up to date.
                </p>
              </div>

              <div className={styles.trustCard}>
                <div className={styles.trustIcon}>
                  <Compass size={28} />
                </div>
                <h3 className={styles.trustTitle}>Always Free</h3>
                <p className={styles.trustText}>
                  EVLocator is completely free to use. No sign-ups, no
                  subscriptions — just open the site and find your nearest
                  charging station.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className={styles.cta}>
            <h2 className={styles.ctaTitle}>Know a Station We&apos;re Missing?</h2>
            <p className={styles.ctaText}>
              Help us build India&apos;s most complete EV charging directory.
              Submit a station and help fellow EV drivers.
            </p>
            <Link href="/submit-station" className={styles.ctaBtn}>
              <MapPin size={18} />
              Submit a Station
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
