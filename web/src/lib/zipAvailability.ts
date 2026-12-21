import {
  inBoxZips,
  nearbyZips,
  addressReviewZips,
  poBoxZips,
  type ServiceZip,
} from "@/content/availability";

export type ZipCoverage =
  | "in-box"
  | "nearby"
  | "address-review"
  | "po-box"
  | "outside"
  | "invalid";

export type ZipCheckResult = {
  coverage: ZipCoverage;
  zip: string | null;
  city: string | null;
};

const toMap = (items: readonly ServiceZip[]) =>
  new Map(items.map((entry) => [entry.zip, entry]));

const inBoxByZip = toMap(inBoxZips);
const nearbyByZip = toMap(nearbyZips);
const reviewByZip = toMap(addressReviewZips);
const poBoxByZip = toMap(poBoxZips);

export function normalizeZip(input: string): string | null {
  const value = input.trim();

  if (!/^\d{5}(?:[- ]?\d{4})?$/.test(value)) {
    return null;
  }

  const zip = value.slice(0, 5);

  return zip === "00000" ? null : zip;
}

export function checkZipAvailability(
  input: string
): ZipCheckResult {
  const zip = normalizeZip(input);

  if (!zip) {
    return {
      coverage: "invalid",
      zip: null,
      city: null,
    };
  }

  const tables: [
    ZipCoverage,
    Map<string, ServiceZip>
  ][] = [
    ["po-box", poBoxByZip],
    ["in-box", inBoxByZip],
    ["address-review", reviewByZip],
    ["nearby", nearbyByZip],
  ];

  for (const [coverage, table] of tables) {
    const entry = table.get(zip);

    if (entry) {
      return {
        coverage,
        zip,
        city: entry.city,
      };
    }
  }

  return {
    coverage: "outside",
    zip,
    city: null,
  };
}
