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
      {/* EXISTING SERVICE PRICING HERO */}

      <PricingHero />

      {/* RED SERVICE BENEFITS BANNER */}

      <section className="w-full bg-[#CF1235] px-5 py-7 text-center text-white">
        <h2 className="text-2xl font-black uppercase text-white sm:text-3xl">
          Professional Service. Transparent Pricing.
        </h2>

        <p className="mt-2 text-base font-medium text-white sm:text-lg">
          Convenient mobile tire and battery services at your
          home or workplace in select Metro Detroit areas.
        </p>
      </section>

      {/* INSTALLATION PACKAGES AND SERVICE CATEGORIES */}

      <div
        id="installation-packages"
        className="scroll-mt-28 bg-[#E3EAF2]"
      >
        <PricingList />
      </div>

      {/* DARK BLUE SECTION DIVIDER */}

      <section className="bg-[#0B1D35] px-5 py-10 text-center text-white sm:py-12">

        <p className="text-sm font-black uppercase tracking-widest text-[#FF6478]">
          KNOW BEFORE YOU BOOK
        </p>

        <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
          Plan Your Service With Confidence
        </h2>

        <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#DCE5F0] sm:text-lg">
          Review estimated service costs, select your service
          and check your location before requesting an appointment.
        </p>

        <Link
          href="#price-estimator"
          className="mt-6 inline-flex min-h-14 items-center justify-center rounded-lg bg-[#CF1235] px-8 py-4 font-extrabold text-white transition-colors hover:bg-[#B91030]"
        >
          CALCULATE MY ESTIMATE
        </Link>

      </section>

      {/* INTERACTIVE SERVICE PRICE ESTIMATOR */}

      <div
        id="price-estimator"
        className="scroll-mt-28 bg-[#E3EAF2]"
      >
        <PricingEstimator />
      </div>

      {/* SPECIAL OFFERS INTRODUCTION */}

      <section className="bg-[#CF1235] px-5 py-9 text-center text-white">

        <p className="text-sm font-black uppercase tracking-widest text-white">
          MORE WAYS TO SAVE
        </p>

        <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
          Special Offers & Savings
        </h2>

        <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-white sm:text-lg">
          Explore battery installation promotions,
          manufacturer tire rebates and available savings.
        </p>

      </section>

      {/* SPECIAL OFFERS AND PROMOTIONS */}

      <div
        id="special-offers"
        className="scroll-mt-28 bg-[#0B1D35]"
      >
        <PricingFeeBanner />
      </div>

      {/* PRICING FREQUENTLY ASKED QUESTIONS */}

      <div
        id="pricing-faq"
        className="scroll-mt-28 bg-[#E3EAF2]"
      >
        <PricingFaq />
      </div>

      {/* BOOKING AND CUSTOMER SUPPORT */}

      <Section className="bg-[#E3EAF2] py-12 sm:py-20">

        <div className="overflow-hidden rounded-2xl bg-[#0B1D35] text-white shadow-lg">

          <div className="bg-[#CF1235] px-5 py-4 text-center">

            <p className="text-sm font-black uppercase tracking-widest text-white sm:text-base">
              CONVENIENT. PROFESSIONAL. MOBILE.
            </p>

          </div>

          <div className="px-6 py-10 text-center sm:px-12 sm:py-14">

            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Ready to Schedule Your Service?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#DCE5F0] sm:text-lg">
              Shop tires and batteries online, request
              professional mobile installation or contact
              GA5 for assistance with your service needs.
            </p>

            <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">

              <Link
                href="/request"
                className="flex min-h-14 items-center justify-center rounded-lg bg-[#CF1235] px-6 py-4 text-base font-extrabold text-white transition-colors hover:bg-[#B91030]"
              >
                Request Mobile Service
              </Link>

              <Link
                href="/shop/tires"
                className="flex min-h-14 items-center justify-center rounded-lg bg-white px-6 py-4 text-base font-extrabold text-[#0B1D35] transition-colors hover:bg-[#E3EAF2]"
              >
                Shop Tires Online
              </Link>

              <Link
                href="/shop/batteries"
                className="flex min-h-14 items-center justify-center rounded-lg bg-white px-6 py-4 text-base font-extrabold text-[#0B1D35] transition-colors hover:bg-[#E3EAF2]"
              >
                Shop Batteries
              </Link>

              <a
                href={site.phoneHref}
                className="flex min-h-14 items-center justify-center rounded-lg border-2 border-white px-6 py-4 text-base font-extrabold text-white transition-colors hover:bg-white/10"
              >
                Call {site.phone}
              </a>

            </div>

            <div className="mt-8 border-t border-white/20 pt-6">

              <p className="text-xl font-black uppercase text-[#FF6478]">
                Free Nationwide Tire Shipping
              </p>

              <p className="mt-3 text-sm text-white/90">
                Available on eligible tire orders.
              </p>

              <p className="mt-2 text-sm text-white/90">
                Mobile installation available in select
                Metro Detroit, Michigan service areas.
              </p>

              <p className="mt-2 text-sm text-white/90">
                Customer Service: 8 AM – 8 PM, Seven Days a Week
              </p>

            </div>

          </div>

        </div>

        {/* DEPOSIT AND INVOICE PAYMENT */}

        <div className="mx-auto mt-10 max-w-2xl overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-md">

          <div className="bg-[#0B1D35] px-6 py-5 text-center">

            <h3 className="font-display text-xl font-extrabold uppercase text-white">
              Make a Payment
            </h3>

          </div>

          <div className="border-t-4 border-[#CF1235] p-6 text-center sm:p-8">

            <p className="text-base leading-relaxed text-[#34465B]">
              Only use the payment option below if GA5 has
              requested a deposit or instructed you to pay
              an outstanding invoice.
            </p>

            <div className="mx-auto mt-6 max-w-sm">

              <StripePayButton className="w-full" />

            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#34465B]">
              Submitting a service request does not
              automatically require payment or confirm
              an appointment.
            </p>

          </div>

        </div>

        {/* FINAL PRICING DISCLAIMER */}

        <div className="mx-auto mt-8 max-w-4xl rounded-xl border-l-4 border-[#CF1235] bg-white p-6">

          <h3 className="font-bold text-[#0B1D35]">
            Important Pricing Information
          </h3>

          <p className="mt-3 text-xs leading-relaxed text-[#34465B] sm:text-sm">
            {pricingCopy.disclaimer}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-[#34465B] sm:text-sm">
            Final service availability and pricing are
            confirmed based on your location, vehicle
            and service requirements.
          </p>

        </div>

      </Section>

    </>
  );
}
