/** Optional details for prefilled service requests */
export type RequestOptions = {
  quantity?: number;
  zip?: string;
  source?: "ga5" | "third-party";
};

/** Build /request URLs with optional preselected details */
export function requestHref(
  serviceId?: string,
  options?: RequestOptions,
): string {
  const params = new URLSearchParams();

  if (serviceId) {
    params.set("service", serviceId);
  }

  if (
    options?.quantity !== undefined &&
    Number.isInteger(options.quantity) &&
    options.quantity > 0
  ) {
    params.set("quantity", String(options.quantity));
  }

  if (options?.zip && /^\d{5}$/.test(options.zip)) {
    params.set("zip", options.zip);
  }

  if (options?.source) {
    params.set("source", options.source);
  }

  const query = params.toString();

  return query ? `/request?${query}` : "/request";
}

/** Services that usually need a tire size */
export const tireRelatedServiceIds = new Set([
  "flat-assistance",
  "tire-change",
  "tire-repair",
  "mount-balance",
]);

export function isTireRelatedService(serviceId: string): boolean {
  return tireRelatedServiceIds.has(serviceId);
}
