import { business, links, SITE_URL } from "./business";

// LocalBusiness JSON-LD, shared by every page through the layout.
// Facts only from docs/business-brief.md. No rating until real reviews
// are curated in Phase 4.
export function localBusinessJsonLd(locale: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: business.name,
    description,
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/brand/logo.png`,
    image: `${SITE_URL}/brand/logo.png`,
    telephone: business.phone.schema,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    hasMap: links.map,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    foundingDate: business.openedOn,
    areaServed: { "@type": "City", name: "Peshawar" },
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash, Easypaisa, JazzCash, Bank transfer",
    knowsLanguage: ["en", "ur"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phone.schema,
      contactType: "customer service",
      availableLanguage: ["English", "Urdu"],
    },
    sameAs: Object.values(business.profiles),
  };
}

export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

/**
 * Service JSON-LD for one service page. The provider points at the
 * LocalBusiness in the layout. An Offer is added only when the brief has a
 * price (never an invented one).
 */
export function serviceJsonLd(args: {
  locale: string;
  path: string;
  name: string;
  description: string;
  fromPrice: number | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: args.name,
    description: args.description,
    url: `${SITE_URL}/${args.locale}${args.path}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "City", name: "Peshawar" },
    ...(args.fromPrice !== null && {
      offers: {
        "@type": "Offer",
        priceCurrency: "PKR",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "PKR",
          minPrice: args.fromPrice,
        },
      },
    }),
  };
}
