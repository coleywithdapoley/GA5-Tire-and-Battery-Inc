import { site } from "@/content/site";
import { getStripePaymentLink } from "@/lib/integrations";
import { cn } from "@/lib/cn";

type StripePayButtonProps = {
  className?: string;
  note?: boolean;
};

/**
 * Confirm-then-pay button. Prefers a Stripe Payment Link when set;
 * otherwise posts to /api/stripe/checkout (uses STRIPE_SECRET_KEY + STRIPE_PRICE_ID).
 */
export function StripePayButton({ className, note = true }: StripePayButtonProps) {
  const paymentLink = getStripePaymentLink();

  const buttonClass =
    "inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-dark";

  return (
    <div className={cn("inline-flex flex-col items-stretch gap-2", className)}>
      {paymentLink ? (
        <a
          href={paymentLink}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >
          {site.ctas.payWithStripe}
        </a>
      ) : (
        <form action="/api/stripe/checkout" method="POST">
          <button type="submit" className={cn(buttonClass, "w-full")}>
            {site.ctas.payWithStripe}
          </button>
        </form>
      )}
      {note ? (
        <p className="text-center text-xs leading-relaxed text-muted sm:text-left">
          {site.stripeNote}
        </p>
      ) : null}
    </div>
  );
}
