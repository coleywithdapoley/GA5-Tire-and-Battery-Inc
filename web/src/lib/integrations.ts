/**
 * Optional live integrations — set in Vercel env (or local .env.local).
 *
 * NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY — Stripe publishable key (pk_...)
 * STRIPE_SECRET_KEY                  — Stripe secret key (sk_...) — server only
 * STRIPE_PRICE_ID                    — Stripe Price id for Checkout (price_...)
 * NEXT_PUBLIC_STRIPE_PAYMENT_LINK    — optional Payment Link URL (https://buy.stripe.com/...)
 * NEXT_PUBLIC_FORMSPREE_ID           — Formspree form id (e.g. xyzabcd)
 * NEXT_PUBLIC_SITE_URL               — canonical site origin for Stripe redirects
 */

export function getStripePaymentLink(): string | null {
  const url = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK?.trim();
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function getStripePublishableKey(): string | null {
  const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim();
  if (!key || !key.startsWith("pk_")) return null;
  return key;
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
