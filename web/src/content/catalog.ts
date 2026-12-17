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
  "Starting price. We do not charge your credit card until your product ships.";

export const shopCopy = {
  tire: {
    eyebrow: "Order request",
    title: "Shop tires",
    subtitle:
      "Enter your vehicle and tire size. Add mobile installation and a preferred time. We reply within 24 hours. We do not charge your credit card until your product ships. This request form stays available even when tire search is added — use it if your size is not listed or you need a custom note.",
    sizeLabel: "Tire size",
    sizePlaceholder: "225/45R17",
    sizeHelper: "On the sidewall or the driver door sticker. This is the size we look up.",
    emptyCatalog:
      "You can request a tire by size while brands are being lined up. We reply within 24 hours. We do not charge your credit card until your product ships.",
    productLegend: "Choose a tire",
    customProduct: "My size is not listed — request it",
    installLabel: "Add mobile installation (mount and balance)",
    installNote: `Mount, balance, and install is $18 to $25 per tire by vehicle class, including tires you buy from GA5. A set of 4 priced from $450 to $749 is $50 off the tires. A set of 4 priced at $750 or more is $100 off. The ${site.mobileServiceFee} call-out is not added on top of tire installation inside The Box.`,
    quantityLabel: "How many tires",
    subject: "GA5 tire order request",
    formType: "tire-order",
  },
  battery: {
    eyebrow: "Order request",
    title: "Shop batteries",
    subtitle:
      "Enter your vehicle and battery group if you know it. Add mobile installation and a preferred time. We reply within 24 hours. We do not charge your credit card until your product ships.",
    sizeLabel: "Battery group",
    sizePlaceholder: "Group 35 or H6",
    sizeHelper:
      "Group size from the old battery, if you have it. We can also match it from the vehicle.",
    emptyCatalog:
      "You can request a battery by vehicle or group size while brands are being lined up. We reply within 24 hours. We do not charge your credit card until your product ships.",
    productLegend: "Choose a battery",
    customProduct: "My battery is not listed — request it",
    installLabel: "Add mobile battery installation",
    installNote: `Free installation in The Box when you buy the battery from GA5. A battery bought somewhere else, or installed outside The Box, is the ${site.mobileServiceFee} call-out, plus installation from $49, plus the battery.`,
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
