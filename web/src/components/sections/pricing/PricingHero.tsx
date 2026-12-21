import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function PricingHero() {
  return (
    <Section className="overflow-hidden border-b border-primary/10 bg-white py-8 sm:py-12">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
            Transparent Pricing. Professional Service.
          </p>

          <h1 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-primary sm:text-5xl">
            Mobile Service Pricing
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Professional tire and battery services delivered directly
            to your home, workplace, or vehicle location. Enjoy
            convenient mobile service with straightforward pricing
            and no unnecessary trips to the repair shop.
          </p>

          <p className="mt-4 text-sm font-semibold text-primary">
            Serving Metro Detroit, Michigan and select surrounding areas.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/request">
              Request Service
            </Button>

            <a
              href={site.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary/20 bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-surface-muted"
            >
              Call {site.phone}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src="/images/pricing-hero.png.png"
            alt="GA5 mobile tire and battery service technician and service truck"
            className="aspect-[4/3] w-full object-cover"
            fetchPriority="high"
          />
        </div>

      </div>
    </Section>
  );
}
