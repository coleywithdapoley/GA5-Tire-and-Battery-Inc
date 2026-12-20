/**
 * Featured tire brands displayed on the homepage.
 * Product availability is based on live TireWeb inventory.
 * tireWebId is the TireWeb brand filter value for this store.
 */
export const stockedBrands = [
  { name: "Michelin", slug: "michelin", tireWebId: 3, logo: "/images/brands/michelin.png" },
  { name: "Goodyear", slug: "goodyear", tireWebId: 6, logo: "/images/brands/goodyear.png" },
  { name: "Bridgestone", slug: "bridgestone", tireWebId: 1, logo: "/images/brands/bridgestone.png" },
  { name: "Continental", slug: "continental", tireWebId: 11, logo: "/images/brands/continental.png" },
  { name: "Pirelli", slug: "pirelli", tireWebId: 9, logo: "/images/brands/pirelli.png" },
  { name: "Cooper", slug: "cooper", tireWebId: 37, logo: "/images/brands/cooper.png" },
  { name: "Hankook", slug: "hankook", tireWebId: 8, logo: "/images/brands/hankook.png" },
  { name: "Kumho", slug: "kumho", tireWebId: 20, logo: "/images/brands/kumho.png" },
  { name: "General Tire", slug: "general", tireWebId: 10, logo: "/images/brands/general.png" },
  { name: "Falken", slug: "falken", tireWebId: 25, logo: "/images/brands/falken.png" },
  { name: "Dunlop", slug: "dunlop", tireWebId: 7, logo: "/images/brands/dunlop.png" },
] as const;

export type StockedBrand = (typeof stockedBrands)[number];

/** Returns the homepage brand for a shop URL slug, if it is one we advertise. */
export function findStockedBrand(slug: string | undefined): StockedBrand | undefined {
  const normalized = slug?.trim().toLowerCase();
  if (!normalized) return undefined;
  return stockedBrands.find((brand) => brand.slug === normalized);
}
