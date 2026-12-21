import Link from "next/link";
import { pricingCopy } from "@/content/pricing";
import { Section } from "@/components/ui/Section";

export function PricingHero() {
  return (
    <Section className="bg-surface-muted py-10 sm:py-16 lg:py-20">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

        {/* HERO TEXT */}

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-accent">
            GA5 Tire & Battery Service Pricing
          </p>

          <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Know Your Price Before We Arrive.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {pricingCopy.subtitle}
          </p>

          <div className="mt-6 space-y-3 text-sm font-semibold text-primary sm:text-base">
            <p>✓ Transparent installation pricing</p>
            <p>✓ Convenient mobile tire and battery services</p>
            <p>✓ One standard mobile service fee per visit</p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#installation-packages"
              className="inline-flex min-h-14 items-center justify-center rounded-lg bg-primary px-6 py-4 text-center text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              View Installation Prices
            </Link>

            <Link
              href="#price-estimator"
              className="inline-flex min-h-14 items-center justify-center rounded-lg border-2 border-primary bg-white px-6 py-4 text-center text-sm font-bold text-primary transition-colors hover:bg-primary/5"
            >
              Estimate My Cost
            </Link>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted">
            Mobile installation available in select Metro
            Detroit, Michigan service areas.
          </p>
        </div>

        {/* HERO IMAGE */}

        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src="/images/pricing-hero.png.png"
            alt="GA5 mobile tire technician reviewing service pricing with a customer beside their vehicle"
            className="aspect-[4/3] w-full object-cover"
            fetchPriority="high"
          />
        </div>
      </div>
    </Section>
  );
}
