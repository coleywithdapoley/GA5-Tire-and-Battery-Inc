import Link from "next/link";
import { Section } from "@/components/ui/Section";

export function PricingFeeBanner() {
  return (
    <Section className="space-y-6 py-8 sm:space-y-8 sm:py-12">

      {/* Mobile Service Fee */}
      <div className="rounded-2xl bg-[#0B1F3A] px-6 py-8 text-center text-white shadow-md sm:px-10 sm:py-10">

        <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">
          Convenient Service At Your Location
        </p>

        <h2 className="mt-2 font-display text-3xl font-extrabold uppercase sm:text-4xl">
          $25 Mobile Service Fee
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
          A $25 mobile service fee applies in addition to
          listed service prices within our standard service area.
          Additional travel charges may apply outside designated areas.
        </p>

        <Link
          href="/availability"
          className="mt-5 inline-flex rounded-lg border border-white/50 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0B1F3A]"
        >
          Check Service Availability
        </Link>

      </div>

      {/* Promotional Cards */}
      <div className="grid gap-6 md:grid-cols-2">

        {/* Four Tire Installation */}
        <article className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-md">

          <img
            src="/images/pricing-four-tires.png"
            alt="GA5 professional four tire installation service"
            className="aspect-[16/10] w-full object-cover"
            loading="lazy"
          />

          <div className="flex flex-1 flex-col p-6 sm:p-8">

            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Tire Installation Special
            </p>

            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-primary sm:text-4xl">
              4 Tires. $100.
            </h2>

            <p className="mt-3 text-base leading-relaxed text-muted">
              Get four tires professionally mounted, balanced,
              and installed at your location for just $100.
              No waiting at a tire shop.
            </p>

            <p className="mt-4 text-sm font-semibold text-primary">
              Plus $25 mobile service fee.
            </p>

            <p className="mt-1 text-sm text-muted">
              Standard service area total: $125.
              Tires sold separately.
            </p>

            <Link
              href="/shop/tires"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
            >
              Shop Tires
            </Link>

            <Link
              href="/request"
              className="mt-3 inline-flex min-h-12 items-center justify-center rounded-lg border border-primary/20 px-6 py-3 text-sm font-bold text-primary transition hover:bg-surface-muted"
            >
              Request Tire Installation
            </Link>

          </div>
        </article>

        {/* Free Battery Installation */}
        <article className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-md">

          <img
            src="/images/pricing-battery-promo.png"
            alt="GA5 mobile automotive battery installation promotion"
            className="aspect-[16/10] w-full object-cover"
            loading="lazy"
          />

          <div className="flex flex-1 flex-col p-6 sm:p-8">

            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Exclusive Battery Offer
            </p>

            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-primary sm:text-4xl">
              Free Battery Installation
            </h2>

            <p className="mt-3 text-base leading-relaxed text-muted">
              Purchase a qualifying automotive battery from GA5
              and receive professional mobile battery installation
              at no additional labor charge.
            </p>

            <p className="mt-4 text-sm font-semibold text-primary">
              $25 mobile service fee still applies.
            </p>

            <p className="mt-1 text-sm text-muted">
              Battery purchase required. Available in select
              mobile installation areas.
            </p>

            <Link
              href="/shop/batteries"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
            >
              Shop Batteries
            </Link>

            <Link
              href="/request"
              className="mt-3 inline-flex min-h-12 items-center justify-center rounded-lg border border-primary/20 px-6 py-3 text-sm font-bold text-primary transition hover:bg-surface-muted"
            >
              Request Battery Installation
            </Link>

          </div>
        </article>

      </div>

      {/* Manufacturer Offers */}
      <div className="rounded-xl border border-primary/10 bg-surface-muted px-6 py-6 text-center">

        <h3 className="font-display text-xl font-extrabold uppercase text-primary">
          More Ways to Save
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          Explore available tire deals, manufacturer rebates,
          and promotional offers.
        </p>

        <Link
          href="/deals"
          className="mt-4 inline-block text-sm font-bold text-accent hover:underline"
        >
          View Current Deals &amp; Rebates
        </Link>

      </div>

    </Section>
  );
}
