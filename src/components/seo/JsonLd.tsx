import { cafe } from "@/data/images";
import { site } from "@/data/site";
import { encodeSrc } from "@/lib/utils";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: site.url,
    image: [
      `${site.url}${encodeSrc(cafe.knightStatue)}`,
      `${site.url}${encodeSrc(cafe.aerialNight)}`,
    ],
    telephone: site.phoneTel,
    sameAs: [site.instagram],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    amenityFeature: site.amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.value,
      reviewCount: site.rating.googleCount,
      bestRating: 5,
    },
    servesCuisine: ["Indian", "Continental"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
