/**
 * Manufacturer rebates currently promoted in TireWeb for this store.
 * Mail-in only. They do not change the price in the tire search cart.
 * Replace this list when TireWeb shows a different rebate.
 */
export const tireOfferCopy = {
  eyebrow: "Current Offers",
  title: "Tire Deals & Manufacturer Rebates",
  intro:
    "Explore current manufacturer rebates and promotional offers on qualifying tires. All offers are subject to manufacturer eligibility requirements, terms, conditions, and expiration dates.",
} as const;

export const tireOffers = [
  {
    id: "dunlop-100",
    brand: "Dunlop",
    logo: "/images/brands/dunlop.png",
    title: "$100 back by mail",
    detail:
      "On four select Dunlop tires, including Blue Response A/S.",
    dates: "Ends December 20, 2026.",
  },
  {
    id: "continental-200",
    brand: "Continental",
    logo: "/images/brands/continental.png",
    title: "Up to $200 back",
    detail:
      "On four Continental SecureContact AW tires. $110 back, plus $90 more if you pay with a Continental Tire Credit Card.",
    dates: "December 8, 2026 through January 31, 2027.",
  },
] as const;
