import type { Metadata } from "next";
import { openingHoursSpecification, site } from "@/content/site";

const businessId = `${site.url}#business`;

const defaultKeywords = [
  "tire shop Duluth GA",
  "battery replacement Duluth",
  "tire installation",
  "auto repair Duluth GA",
  "GA5 Tire and Battery",
];

type PageMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path = "",
  keywords,
}: PageMetadataInput): Metadata {
  const pageTitle = title ? `${title} | ${site.name}` : site.name;
  const pageDescription = description ?? site.description;
  const url = `${site.url}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: keywords ?? defaultKeywords,
    metadataBase: new URL(site.url),
    alternates: { canonical: path || "/" },
    robots: { index: true, follow: true },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
    },
  };
}

export const pageSeo = {
  home: {
    description:
      "GA5 Tire and Battery Inc in Duluth, GA — tire sales, installation, rotation, flat repair, battery testing, and replacement. Call or request service online.",
    path: "/",
  },
  services: {
    title: "Services",
    description:
      "Tire sales, installation, rotation, balancing, flat repair, battery testing, replacement, and preventive checks at GA5 Tire and Battery Inc in Duluth, GA.",
    path: "/services",
    keywords: [
      ...defaultKeywords,
      "tire rotation Duluth",
      "flat tire repair",
      "car battery replacement",
    ],
  },
  request: {
    title: "Request Service",
    description:
      "Request tire or battery service at GA5 Tire and Battery Inc in Duluth, GA. Share your vehicle details and preferred visit time — we will contact you to confirm.",
    path: "/request",
    keywords: [
      ...defaultKeywords,
      "schedule tire service",
      "book battery replacement",
    ],
  },
  contact: {
    title: "Contact",
    description:
      "Contact GA5 Tire and Battery Inc in Duluth, GA — phone, address, hours, directions, and messages. Local tire and battery shop serving North Metro Atlanta.",
    path: "/contact",
    keywords: [
      ...defaultKeywords,
      "tire shop near me Duluth",
      "GA5 hours and location",
    ],
  },
} as const;

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "LocalBusiness"],
    "@id": businessId,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: `${site.url}/opengraph-image.png`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: site.address.mapsHref,
    areaServed: site.serviceArea,
    openingHoursSpecification: openingHoursSpecification.map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: row.dayOfWeek,
      opens: row.opens,
      closes: row.closes,
    })),
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@id": businessId },
    inLanguage: "en-US",
  };
}

export function structuredDataGraph() {
  return [localBusinessJsonLd(), webSiteJsonLd()];
}
