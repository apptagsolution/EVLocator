import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

/* ---------- Fonts ---------- */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

/* ---------- Metadata ---------- */
export const metadata: Metadata = {
  title: {
    template: "%s | EVLocator",
    default: "EVLocator - Find EV Charging Stations Across India",
  },
  description:
    "Find EV charging stations near you across India. Browse a comprehensive directory of electric vehicle chargers in Gujarat and beyond — with locations, connector types, pricing, and real-time availability.",
  keywords: [
    "ev charging stations near me",
    "electric vehicle charging",
    "EV charger India",
    "EV charging station Gujarat",
    "electric car charging points",
    "ev charging station directory",
  ],
  authors: [{ name: "EVLocator" }],
  creator: "EVLocator",
  publisher: "EVLocator",
  metadataBase: new URL("https://evlocator.in"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://evlocator.in",
    siteName: "EVLocator",
    title: "EVLocator - Find EV Charging Stations Across India",
    description:
      "Discover EV charging stations near you across India. Comprehensive directory with locations, connector types, pricing, and availability.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "EVLocator - EV Charging Station Directory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EVLocator - Find EV Charging Stations Across India",
    description:
      "Discover EV charging stations near you across India. Comprehensive directory with locations, connector types, pricing, and availability.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/* ---------- Schema.org JSON-LD ---------- */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EVLocator",
  url: "https://evlocator.in",
  logo: "https://evlocator.in/logo.png",
  description:
    "India's comprehensive EV charging station directory. Find electric vehicle chargers near you with real-time availability, connector types, and pricing.",
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    availableLanguage: ["English", "Hindi"],
  },
};

/* ---------- Root Layout ---------- */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
