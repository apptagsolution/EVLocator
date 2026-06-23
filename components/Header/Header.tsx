'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Zap, Menu, X, Search } from 'lucide-react';
import styles from './Header.module.css';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Find Stations', href: '/search' },
  { label: 'Cities', href: '/ev-charging-stations-in-surat' },
  { label: 'Operators', href: '/operator/tata-power' },
  { label: 'Blog', href: '/blog' },
  { label: 'About Us', href: '/about' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Lock body scroll when mobile drawer is open */
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <Zap size={24} />
          </span>
          <span className={styles.logoText}>EVLocator</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className={styles.actions}>
          <Link href="/search" className={styles.searchBtn} aria-label="Search">
            <Search size={20} />
          </Link>
          <Link href="/submit-station" className={styles.submitBtn}>
            Submit Station
          </Link>
          <button
            className={styles.hamburger}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile Drawer */}
      <div className={`${styles.drawer} ${mobileOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.drawerHeader}>
          <Link href="/" className={styles.logo} onClick={() => setMobileOpen(false)}>
            <span className={styles.logoIcon}>
              <Zap size={24} />
            </span>
            <span className={styles.logoText}>EVLocator</span>
          </Link>
          <button
            className={styles.closeBtn}
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>
        <nav className={styles.drawerNav}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.drawerLink}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/submit-station"
            className={styles.drawerSubmit}
            onClick={() => setMobileOpen(false)}
          >
            Submit Station
          </Link>
        </nav>
      </div>
    </header>
  );
}
