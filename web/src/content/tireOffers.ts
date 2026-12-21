/**
 * Manufacturer rebates promoted through TireWeb.
 * Update offer dates and eligibility when manufacturer
 * promotions change.
 */

export const tireOfferCopy = {
  eyebrow: "Current Offers",

  title: "Tire Deals & Manufacturer Rebates",

  intro:
    "Explore available manufacturer rebates and promotional offers on qualifying tires. All offers are subject to manufacturer eligibility requirements, terms, conditions and expiration dates.",
} as const;

export const tireOffers = [
  {
    id: "continental-200",
    brand: "Continental",
    logo: "/images/brands/continental.png",

    title: "Up to $200 back",

    detail:
      "On four Continental SecureContact AW tires. $110 back, plus $90 more if you pay with a Continental Tire Credit Card.",

    dates: "December 8, 2026 through January 31, 2027.",

    startsOn: "2026-12-08",
    endsOn: "2027-01-31",
  },
] as const;

/**
 * Return only offers within their advertised purchase dates.
 * Dates are evaluated in Eastern Time.
 */

export function getActiveTireOffers() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Detroit",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  const today = `${year}-${month}-${day}`;

  return tireOffers.filter(
    (offer) =>
      offer.startsOn <= today &&
      today <= offer.endsOn,
  );
}
