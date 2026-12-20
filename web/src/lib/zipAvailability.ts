import {
  inBoxZips,
  nearbyZips,
  type ServiceZip,
} from "@/content/availability";

export type ZipCoverage = "in-box" | "nearby" | "outside" | "invalid";

export type ZipCheckResult = {
  coverage: ZipCoverage;
  zip: string | null;
  city: string | null;
};

const inBoxByZip = new Map(inBoxZips.map((entry) => [entry.zip, entry]));
const nearbyByZip = new Map(nearbyZips.map((entry) => [entry.zip, entry]));

export function normalizeZip(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 5) return digits;
  if (digits.length === 9) return digits.slice(0, 5);
  return null;
}

function matchZip(
  zip: string,
  table: Map<string, ServiceZip>,
): ServiceZip | undefined {
  return table.get(zip);
}

export function checkZipAvailability(input: string): ZipCheckResult {
  const zip = normalizeZip(input);
  if (!zip) {
    return { coverage: "invalid", zip: null, city: null };
  }

  const inBox = matchZip(zip, inBoxByZip);
  if (inBox) {
    return { coverage: "in-box", zip, city: inBox.city };
  }

  const nearby = matchZip(zip, nearbyByZip);
  if (nearby) {
    return { coverage: "nearby", zip, city: nearby.city };
  }

  return { coverage: "outside", zip, city: null };
}
