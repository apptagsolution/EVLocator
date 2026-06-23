/* ============================================================
   Submit Station — Layout with SEO Metadata
   ============================================================ */

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Submit a Charging Station',
  description:
    'Help grow the EVLocator directory by submitting a new EV charging station. Share charging station details including location, charger types, pricing, and amenities.',
  openGraph: {
    title: 'Submit a Charging Station | EVLocator',
    description:
      'Add a new EV charging station to the EVLocator directory. Help fellow EV drivers find charging points across India.',
  },
};

export default function SubmitStationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
