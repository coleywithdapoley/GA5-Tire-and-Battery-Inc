import type { Metadata } from "next";
import { openingHoursSpecification, site } from "@/content/site";

const businessId = `${site.url}#business`;

const defaultKeywords = [
  "mobile tire service Detroit",
  "roadside battery replacement Detroit",
  "mobile tire change Metro Detroit",
  "jump start Detroit",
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
      "GA5 Tire and Battery Inc — mobile tire and battery roadside assistance in Detroit and Metro Detroit. We come to you at home, work, or roadside. Call (248) 429-7615.",
    path: "/",
  },
  services: {
    title: "Services",
    description:
      "Mobile tire change, flat repair, battery testing and replacement, jump starts, fuel delivery, lockouts, and mounting in Detroit and Metro Detroit.",
    path: "/services",
    keywords: [
      ...defaultKeywords,
      "flat tire roadside Detroit",
      "mobile battery replacement",
      "fuel delivery Detroit",
    ],
  },
  pricing: {
    title: "Pricing",
    description:
      "Transparent mobile tire and battery pricing from GA5 Tire and Battery Inc in Detroit and Metro Detroit. $25 mobile service fee plus clear starting rates.",
    path: "/pricing",
    keywords: [
      ...defaultKeywords,
      "mobile tire service cost Detroit",
      "jump start price Detroit",
    ],
  },
  request: {
    title: "Request Service",
    description:
      "Request mobile tire or battery service from GA5 Tire and Battery Inc. We come to you across Detroit and Metro Detroit — confirm by phone or text.",
    path: "/request",
    keywords: [
      ...defaultKeywords,
      "request mobile tire service",
      "roadside assistance Detroit",
    ],
  },
  contact: {
    title: "Service Area & Contact",
    description:
      "GA5 Tire and Battery Inc service area: Detroit, Inkster, Dearborn, Westland, Livonia, and Metro Detroit. Call (248) 429-7615 — typically within 45 minutes from Inkster.",
    path: "/contact",
    keywords: [
      ...defaultKeywords,
      "mobile tire service near me Detroit",
      "Inkster roadside assistance",
      "Metro Detroit tire service area",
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
