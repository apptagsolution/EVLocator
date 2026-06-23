/* ============================================================
   Search — Layout with SEO Metadata
   ============================================================ */

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Search EV Charging Stations',
  description:
    'Search and filter EV charging stations across India. Find stations by city, operator, charger type, and power output on EVLocator.',
  openGraph: {
    title: 'Search EV Charging Stations | EVLocator',
    description:
      'Browse and filter EV charging stations across India. Compare operators, charger types, and pricing.',
  },
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
