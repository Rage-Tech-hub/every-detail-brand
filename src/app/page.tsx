import Landing from "@/components/landing";

export const metadata = {
  title: "Mobile Car Detailing in Decatur, GA | Every Detail",
  description:
    "Mobile car detailing in Decatur, Brookhaven and nearby Atlanta. Every Detail brings its own water and power to your driveway. Call (404) 855-0672 or get your exact price back. 5.0 stars, 170+ Google reviews.",
  alternates: { canonical: "/" },
};

/**
 * LocalBusiness JSON-LD — built only from facts found on public listings.
 * Sources: everydetail.co (site + embedded JSON-LD), Yelp, MapQuest.
 * No invented ratings, prices, hours or addresses.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "AutoWash"],
  name: "Every Detail",
  description:
    "Mobile car detailing in Decatur, GA and nearby Atlanta neighborhoods. A trained, student-run team with 100% electric mobile rigs that bring their own power and water to your driveway.",
  url: "https://www.everydetail.co/",
  telephone: "+14048550672",
  address: {
    "@type": "PostalAddress",
    streetAddress: "223 Coventry Rd",
    addressLocality: "Decatur",
    addressRegion: "GA",
    postalCode: "30030",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 33.77886, longitude: -84.3073 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "14:00",
      closes: "20:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "15:30",
    },
  ],
  areaServed: [
    "Decatur, GA",
    "Brookhaven, GA",
    "Avondale Estates, GA",
    "Chamblee, GA",
    "North Buckhead, GA",
    "North Druid Hills, GA",
    "Sandy Springs, GA",
    "Dunwoody, GA",
    "Briarcliff, GA",
    "Atlanta, GA",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "170",
    bestRating: "5",
    worstRating: "1",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Landing />
    </>
  );
}
