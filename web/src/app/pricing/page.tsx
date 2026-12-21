import Link from "next/link";
import { PricingHero } from "@/components/sections/pricing/PricingHero";
import { PricingFeeBanner } from "@/components/sections/pricing/PricingFeeBanner";
import { PricingList } from "@/components/sections/pricing/PricingList";
import { PricingEstimator } from "@/components/sections/pricing/PricingEstimator";
import { PricingFaq } from "@/components/sections/pricing/PricingFaq";
import { StripePayButton } from "@/components/ui/StripePayButton";
import { pricingCopy } from "@/content/pricing";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.pricing.title,
  description: pageSeo.pricing.description,
  path: pageSeo.pricing.path,
  keywords: [...pageSeo.pricing.keywords],
});

export default function PricingPage() {
  return (
    <>
      {/* 1. SERVICE PRICING HERO */}

      <PricingHero />

      {/* 2. INSTALLATION PACKAGES AND SERVICE CATEGORIES */}

      <div
        id="installation-packages"
        className="scroll-mt-28"
      >
        <PricingList />
      </div>

      {/* 3. INTERACTIVE SERVICE PRICE ESTIMATOR */}

      <div
        id="price-estimator"
        className="scroll-mt-28"
      >
        <PricingEstimator />
      </div>

      {/* 4. SPECIAL OFFERS AND PROMOTIONS */}

      <div
        id="special-offers"
        className="scroll-mt-28"
      >
        <PricingFeeBanner />
      </div>

      {/* 5. PRICING FREQUENTLY ASKED QUESTIONS */}

      <div
        id="pricing-faq"
        className="scroll-mt-28"
      >
        <PricingFaq />
      </div>

      {/* 6. BOOKING AND CUSTOMER SUPPORT */}

      <Section className="py-12 sm:py-20">
        <div className="rounded-2xl bg-primary px-6 py-10 text-center text-white sm:px-12 sm:py-14">
          <p className="text-sm font-bold uppercase tracking-widest text-white/80">
            Convenient. Professional. Mobile.
          </p>

          <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            Ready to Schedule Your Service?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Shop tires and batteries online, request
            professional mobile installation or contact
            GA5 for assistance with your service needs.
          </p>

          <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
            <Link
              href="/request"
              className="flex min-h-14 items-center justify-center rounded-lg bg-white px-6 py-4 text-sm font-bold text-primary transition-opacity hover:opacity-90"
            >
              Request Mobile Service
            </Link>

            <Link
              href="/shop/tires"
              className="flex min-h-14 items-center justify-center rounded-lg border border-white/50 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Shop Tires Online
            </Link>

            <Link
              href="/shop/batteries"
              className="flex min-h-14 items-center justify-center rounded-lg border border-white/50 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Shop Batteries
            </Link>

            <a
              href={site.phoneHref}
              className="flex min-h-14 items-center justify-center rounded-lg border border-white/50 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Call {site.phone}
            </a>
          </div>

          <div className="mt-8 border-t border-white/20 pt-6">
            <p className="text-sm font-semibold text-white">
              Free Nationwide Tire Shipping
            </p>

            <p className="mt-2 text-sm text-white/80">
              Mobile installation available in select
              Metro Detroit, Michigan service areas.
            </p>

            <p className="mt-2 text-sm text-white/80">
              Customer Service: 8 AM – 8 PM, Seven Days a Week
            </p>
          </div>
        </div>

        {/* DEPOSIT AND INVOICE PAYMENT */}

        <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-primary/10 bg-surface-muted p-6 text-center sm:p-8">
          <h3 className="font-display text-xl font-extrabold uppercase text-primary">
            Make a Payment
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            Only use the payment option below if GA5 has
            requested a deposit or instructed you to pay
            an outstanding invoice.
          </p>

          <div className="mx-auto mt-5 max-w-sm">
            <StripePayButton className="w-full" />
          </div>

          <p className="mt-3 text-xs leading-relaxed text-muted">
            Submitting a service request does not
            automatically require payment or confirm
            an appointment.
          </p>
        </div>

        {/* FINAL PRICING DISCLAIMER */}

        <div className="mx-auto mt-8 max-w-4xl text-center">
          <p className="text-xs leading-relaxed text-muted sm:text-sm">
            {pricingCopy.disclaimer}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
            Final service availability and pricing are
            confirmed based on your location, vehicle
            and service requirements.
          </p>
        </div>
      </Section>
    </>
  );
}
