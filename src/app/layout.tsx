import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const SITE = "https://www.everydetail.co/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Mobile Car Detailing in Decatur, GA | Every Detail",
    template: "%s | Every Detail",
  },
  description:
    "Mobile car detailing in Decatur, GA. Every Detail brings its own water and power to your driveway. Call (404) 855-0672 for your exact price. 5.0 stars, 170+ Google reviews.",
  keywords: [
    "mobile car detailing Decatur GA",
    "car detailing Decatur",
    "mobile detailing Atlanta",
    "interior detailing Decatur GA",
    "ceramic coating Decatur GA",
    "paint correction Decatur GA",
  ],
  openGraph: {
    title: "Mobile Car Detailing in Decatur, GA | Every Detail",
    description:
      "We come to your driveway in Decatur and nearby Atlanta with our own water and power. Send the year, make and model, get your exact price back.",
    url: SITE,
    siteName: "Every Detail",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/hero.jpg", width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Car Detailing in Decatur, GA | Every Detail",
    description:
      "Mobile detailing in Decatur & nearby Atlanta. Send the car, get the price. 5.0 stars, 170+ Google reviews.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f3f1ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Same three families the live site loads */}
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Barlow:wght@400;500;600;700&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" as="image" href="/images/logo.png" />
      </head>
      <body className="grain bg-paper text-ink">{children}</body>
    </html>
  );
}
