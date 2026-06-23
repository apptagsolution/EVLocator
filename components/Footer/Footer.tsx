import Link from 'next/link';
import { Zap, Mail, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';

const popularCities = [
  { name: 'Surat', slug: 'surat' },
  { name: 'Ahmedabad', slug: 'ahmedabad' },
  { name: 'Vadodara', slug: 'vadodara' },
  { name: 'Rajkot', slug: 'rajkot' },
  { name: 'Gandhinagar', slug: 'gandhinagar' },
  { name: 'Bhavnagar', slug: 'bhavnagar' },
  { name: 'Jamnagar', slug: 'jamnagar' },
];

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Find Stations', href: '/search' },
  { label: 'Submit Station', href: '/submit-station' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog & Guides', href: '/blog' },
];

const resources = [
  { label: 'EV Charging Cost Guide', href: '/blog/ev-charging-cost-india-2024' },
  { label: 'EV Road Trip Routes', href: '/blog/top-10-ev-road-trips-india' },
  { label: 'Home Charging Guide', href: '/blog/best-home-ev-charging-solutions-india' },
  { label: 'CCS2 Chargers', href: '/search?chargerType=CCS2' },
  { label: 'DC Fast Chargers', href: '/search?chargerType=DC+Fast' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.grid}>
          {/* Column 1: Brand */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon}>
                <Zap size={20} />
              </span>
              <span className={styles.logoText}>EVLocator</span>
            </Link>
            <p className={styles.brandDesc}>
              India&apos;s most comprehensive EV charging station directory.
              Find, compare and navigate to charging stations across 500+ cities.
            </p>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <Mail size={16} />
                <span>hello@evlocator.in</span>
              </div>
              <div className={styles.contactItem}>
                <MapPin size={16} />
                <span>Surat, Gujarat, India</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className={styles.linkCol}>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <ul className={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Popular Cities */}
          <div className={styles.linkCol}>
            <h3 className={styles.colTitle}>Popular Cities</h3>
            <ul className={styles.linkList}>
              {popularCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/ev-charging-stations-in-${city.slug}`}
                    className={styles.footerLink}
                  >
                    EV Stations in {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className={styles.linkCol}>
            <h3 className={styles.colTitle}>Resources</h3>
            <ul className={styles.linkList}>
              {resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} EVLocator. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy" className={styles.bottomLink}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={styles.bottomLink}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
