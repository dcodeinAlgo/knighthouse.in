import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cinzel, Outfit } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { cafe } from "@/data/images";
import { site } from "@/data/site";
import { encodeSrc } from "@/lib/utils";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "KnightHouse — The House of Knights | C Scheme, Jaipur",
    template: "%s · KnightHouse",
  },
  description: site.description,
  keywords: [
    "KnightHouse",
    "Knighthouse Jaipur",
    "knight cafe Jaipur",
    "C Scheme bar",
    "rooftop cafe Jaipur",
    "Panch Batti",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "KnightHouse — The House of Knights",
    description: site.description,
    images: [
      {
        url: encodeSrc(cafe.knightStatue),
        alt: "Knight on horseback at the KnightHouse entrance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KnightHouse — The House of Knights",
    description: site.description,
    images: [encodeSrc(cafe.aerialNight)],
  },
  alternates: {
    canonical: site.url,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0a08",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${cinzel.variable} ${outfit.variable}`}>
      <body className="bg-ink pb-[calc(5.25rem+env(safe-area-inset-bottom))] font-body text-parchment antialiased md:pb-0">
        <JsonLd />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <Navbar />
        {children}
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
