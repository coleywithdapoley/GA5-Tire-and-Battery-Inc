/** Build /request URLs with optional preselected service */
export function requestHref(serviceId?: string): string {
  if (!serviceId) return "/request";
  return `/request?service=${encodeURIComponent(serviceId)}`;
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
