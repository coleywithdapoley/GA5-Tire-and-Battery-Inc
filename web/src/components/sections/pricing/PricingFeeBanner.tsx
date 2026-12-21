import Link from "next/link";
import {
  batteryInstallationPromo,
  pricingCopy,
  mobileServiceFeeAmount,
} from "@/content/pricing";
import { Section } from "@/components/ui/Section";

export function PricingFeeBanner() {
  return (
    <Section className="py-12 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-accent">
          More Ways to Save
        </p>

        <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-primary sm:text-4xl">
          Special Offers & Savings
        </h2>

        <p className="mt-4 text-base leading-relaxed text-muted">
          Explore installation promotions and available
          manufacturer offers when shopping with GA5
          Tire & Battery.
        </p>
      </div>

      <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">

        {/* FREE BATTERY INSTALLATION */}

        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
          <div className="overflow-hidden">
            <img
              src={batteryInstallationPromo.image}
              alt="GA5 technician providing professional automotive battery installation"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              GA5 Special Offer
            </p>

            <h3 className="mt-3 font-display text-3xl font-extrabold uppercase text-primary">
              Free Battery Installation
            </h3>

            <p className="mt-4 text-base leading-relaxed text-muted">
              {batteryInstallationPromo.description}
            </p>

            <div className="mt-6 rounded-xl bg-surface-muted p-5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-muted">
                  Standard installation
                </span>

                <span className="font-bold text-primary">
                  FREE
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                <span className="text-muted">
                  Mobile service fee
                </span>

                <span className="font-bold text-primary">
                  ${mobileServiceFeeAmount}
                </span>
              </div>

              <div className="mt-4 border-t border-primary/10 pt-4">
                <p className="text-xs font-bold uppercase tracking-wide text-muted">
                  Starting Service Total
                </p>

                <p className="mt-1 font-display text-4xl font-extrabold text-primary">
                  ${batteryInstallationPromo.total}
                </p>
              </div>

              <p className="mt-3 text-sm font-bold text-primary">
                Battery sold separately.
              </p>
            </div>

            <p className="mb-6 mt-4 text-xs leading-relaxed text-muted">
              {batteryInstallationPromo.terms}
            </p>

            <Link
              href="/shop/batteries"
              className="mt-auto flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-6 py-3 text-center text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Shop Batteries
            </Link>
          </div>
        </article>

        {/* MANUFACTURER REBATES */}

        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
          <div className="flex aspect-[16/9] flex-col items-center justify-center bg-primary px-6 py-8 text-center text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-white/80">
              Shop Smart. Save More.
            </p>

            <p className="mt-4 font-display text-4xl font-extrabold uppercase leading-tight sm:text-5xl">
              Manufacturer
              <br />
              Rebates & Offers
            </p>

            <p className="mt-4 text-sm font-semibold text-white/90 sm:text-base">
              Free Nationwide Tire Shipping
            </p>
          </div>

          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Tire Savings
            </p>

            <h3 className="mt-3 font-display text-3xl font-extrabold uppercase text-primary">
              Save on Your Next Set of Tires
            </h3>

            <p className="mt-4 text-base leading-relaxed text-muted">
              {pricingCopy.tireOffersBody}
            </p>

            <div className="mt-6 rounded-xl bg-surface-muted p-5">
              <h4 className="font-bold text-primary">
                Explore Available Savings
              </h4>

              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-primary">
                <li>✓ Manufacturer tire rebates</li>
                <li>✓ Seasonal promotional offers</li>
                <li>✓ Savings on qualifying tire purchases</li>
                <li>✓ Free nationwide tire shipping</li>
              </ul>
            </div>

            <p className="mb-6 mt-4 text-xs leading-relaxed text-muted">
              Offers are subject to manufacturer terms,
              qualifying products, purchase requirements
              and expiration dates. Installation charges
              are separate unless otherwise stated.
            </p>

            <div className="mt-auto flex flex-col gap-3">
              <Link
                href="/deals"
                className="flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-6 py-3 text-center text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                View Current Offers
              </Link>

              <Link
                href="/shop/tires"
                className="flex min-h-12 w-full items-center justify-center rounded-lg border border-primary/20 bg-white px-6 py-3 text-center text-sm font-bold text-primary transition-colors hover:bg-surface-muted"
              >
                Shop Tires Online
              </Link>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
