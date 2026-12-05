import { site } from "@/content/site";

export type ShopKind = "tire" | "battery";

export type CatalogProduct = {
  id: string;
  brand: string;
  name: string;
  /** Tire size (225/45R17) or battery group (Group 35, H6). */
  size: string;
  startingPrice: string;
};

/**
 * Products GA5 chooses to offer. Leave empty until they send brands,
 * sizes, and starting prices. The shop still accepts a size-based request.
 */
export const tireProducts: CatalogProduct[] = [];

export const batteryProducts: CatalogProduct[] = [];

export const availabilityNote =
  "Starting price. Confirmed after we check availability. We do not charge until we confirm the part.";

export const shopCopy = {
  tire: {
    eyebrow: "Order request",
    title: "Shop tires",
    subtitle:
      "Enter your vehicle and tire size. Add mobile installation and a preferred time. We check our wholesaler and reply within 24 hours. You do not pay until we confirm we can get the tire. This request form stays available even when tire search is added — use it if your size is not listed or you need a custom note.",
    sizeLabel: "Tire size",
    sizePlaceholder: "225/45R17",
    sizeHelper: "On the sidewall or the driver door sticker. This is the size we look up.",
    emptyCatalog:
      "We are lining up the first brands with our wholesaler. You can still request a tire by size. We check availability and reply within 24 hours before any payment.",
    productLegend: "Choose a tire",
    customProduct: "My size is not listed — request it",
    installLabel: "Add mobile installation (mount and balance)",
    installNote: `Labor is quoted for your tire size. The ${site.mobileServiceFee} mobile service fee is added when we come to you.`,
    quantityLabel: "How many tires",
    subject: "GA5 tire order request",
    formType: "tire-order",
  },
  battery: {
    eyebrow: "Order request",
    title: "Shop batteries",
    subtitle:
      "Enter your vehicle and battery group if you know it. Add mobile installation and a preferred time. We check our wholesaler and reply within 24 hours. You do not pay until we confirm we can get the battery.",
    sizeLabel: "Battery group",
    sizePlaceholder: "Group 35 or H6",
    sizeHelper:
      "Group size from the old battery, if you have it. We can also match it from the vehicle.",
    emptyCatalog:
      "We are lining up the first batteries with our wholesaler. You can still request one by vehicle or group size. We check availability and reply within 24 hours before any payment.",
    productLegend: "Choose a battery",
    customProduct: "My battery is not listed — request it",
    installLabel: "Add mobile battery installation",
    installNote: `Labor starts at $49, plus the battery. The ${site.mobileServiceFee} mobile service fee is added when we come to you.`,
    quantityLabel: "How many batteries",
    subject: "GA5 battery order request",
    formType: "battery-order",
  },
} as const;

export const tireQuantityOptions = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "4", label: "4" },
] as const;

export const batteryQuantityOptions = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
] as const;

export const customProductId = "request-by-size";

export function productsFor(kind: ShopKind): CatalogProduct[] {
  return kind === "tire" ? tireProducts : batteryProducts;
}

export function normalizeSize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function filterProducts(
  products: CatalogProduct[],
  sizeQuery: string,
): CatalogProduct[] {
  const query = normalizeSize(sizeQuery);
  if (query.length < 3) return products;
  return products.filter((product) => normalizeSize(product.size).includes(query));
}
