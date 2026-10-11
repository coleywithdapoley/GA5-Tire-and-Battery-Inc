/**
 * Optional live integrations — set in Vercel env (or local .env.local).
 *
 * NEXT_PUBLIC_PAYPAL_URL   — PayPal.me or hosted button URL
 * NEXT_PUBLIC_FORMSPREE_ID — Formspree form id (e.g. xyzabcd)
 */

export function getPaypalUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_PAYPAL_URL?.trim();
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function getFormspreeEndpoint(): string | null {
  const id = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim();
  if (!id) return null;
  // Accept bare id or full URL
  if (id.startsWith("https://formspree.io/")) return id;
  return `https://formspree.io/f/${id}`;
}

export function formsAreLive(): boolean {
  return Boolean(getFormspreeEndpoint());
}
