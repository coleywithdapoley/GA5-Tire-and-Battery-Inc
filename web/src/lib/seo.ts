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
      "Shop tires and batteries from GA5 Tire and Battery Inc in The Box around Inkster. Free battery installation in The Box when you buy the battery from us. Tire installation is $18 to $25 per tire. Call (248) 429-7615.",
    path: "/",
  },
  shopTires: {
    title: "Shop Tires",
    description:
      "Buy tires from GA5 Tire and Battery Inc. Search by vehicle or size, add a tire to the cart, and check out in the tire search.",
    path: "/shop/tires",
    keywords: [
      ...defaultKeywords,
      "buy tires Detroit",
      "mobile tire installation Detroit",
      "order tires Metro Detroit",
    ],
  },
  shopBatteries: {
    title: "Shop Batteries",
    description:
      "Request a car battery with mobile installation from GA5 Tire and Battery Inc in The Box around Inkster. We do not charge your credit card until your product ships.",
    path: "/shop/batteries",
    keywords: [
      ...defaultKeywords,
      "buy car battery Detroit",
      "mobile battery installation Detroit",
    ],
  },
  services: {
    title: "Services",
    description:
      "Mobile tire change, flat repair, battery testing and replacement, jump starts, fuel delivery, lockouts, and mounting in The Box around Inkster.",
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
      "Transparent mobile tire and battery pricing from GA5 Tire and Battery Inc. Free battery installation in The Box, tire install by vehicle class. Manufacturer rebates are listed as separate offers on Deals.",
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
      "Request mobile tire or battery service from GA5 Tire and Battery Inc. We come to you in The Box around Inkster — confirm by phone or text.",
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
      "GA5 Tire and Battery Inc serves The Box: I-275 on the west, I-94 on the south, M-39 on the east, I-96 on the north. Call (248) 429-7615 — typically within 45 minutes from Inkster.",
    path: "/contact",
    keywords: [
      ...defaultKeywords,
      "mobile tire service near me Detroit",
      "Inkster roadside assistance",
      "The Box tire service area Inkster",
    ],
  },
  availability: {
    title: "Check Installation Availability",
    description:
      "Enter your ZIP code to check GA5 Tire and Battery Inc mobile installation availability. ZIP codes in The Box can get serviced with no additional travel charge.",
    path: "/availability",
    keywords: [
      ...defaultKeywords,
      "check tire installation availability",
      "ZIP code service area Detroit",
      "The Box ZIP code checker",
    ],
  },
  deals: {
    title: "Deals",
    description:
      "Separate tire rebate offers from GA5 Tire and Battery Inc: $100 back by mail on select Dunlop tires through December 20, 2026, and up to $200 back on Continental SecureContact AW through January 31, 2027.",
    path: "/deals",
    keywords: [
      ...defaultKeywords,
      "tire discounts Detroit",
      "tire rebate Detroit",
    ],
  },
  faq: {
    title: "FAQ",
    description:
      "Answers on GA5 mobile service in The Box, free battery installation inside The Box, tire installation rates, the $25 call-out, and when we charge your card.",
    path: "/faq",
    keywords: [
      ...defaultKeywords,
      "GA5 tire FAQ",
      "mobile tire installation cost The Box",
      "GA5 battery warranty",
    ],
  },
  about: {
    title: "About",
    description:
      "GA5 Tire and Battery Inc sells tires online with nationwide shipping and mobile installation in select areas around Inkster.",
    path: "/about",
    keywords: [
      ...defaultKeywords,
      "GA5 Tire and Battery Inc",
      "Inkster tire installation",
    ],
  },
  partners: {
    title: "Installer Partners",
    description:
      "Apply to become a GA5 Tire and Battery Inc installer partner. Short application for mobile install partners in and around The Box.",
    path: "/partners",
    keywords: [
      ...defaultKeywords,
      "tire installer partner Detroit",
      "mobile tire installer application",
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
