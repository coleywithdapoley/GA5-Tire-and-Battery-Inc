import { PricingFeeBanner } from "@/components/sections/pricing/PricingFeeBanner";
import { PricingHero } from "@/components/sections/pricing/PricingHero";
import { PricingList } from "@/components/sections/pricing/PricingList";
import { StripePayButton } from "@/components/ui/StripePayButton";
import { pricingCopy } from "@/content/pricing";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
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
      <PricingHero />
      <PricingFeeBanner />
      <PricingList />
      <Section className="py-8 sm:py-12">
        <div className="mx-auto flex max-w-lg flex-col items-center text-center">
          <h2 className="font-display text-xl font-extrabold uppercase text-primary">
            Ready to book?
          </h2>
          <p className="mt-2 text-sm text-muted">
            Pick a price above to prefill a request, or call if you need help now.
          </p>
          <div className="mt-5 flex w-full flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
            <Button href="/shop/tires">{site.ctas.shopTires}</Button>
            <Button href="/shop/batteries" variant="secondary">
              {site.ctas.shopBatteries}
            </Button>
            <Button href="/request" variant="secondary">
              {site.ctas.roadsideHelp}
            </Button>
            <Button href={site.phoneHref} variant="secondary">
              Call {site.phone}
            </Button>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-md border-t border-primary/10 pt-8 text-center">
          <h3 className="text-sm font-bold text-primary">Pay online</h3>
          <p className="mt-2 text-xs text-muted sm:text-sm">
            Only pay with Stripe when GA5 asks for a deposit or invoice.
          </p>
          <StripePayButton className="mt-4 w-full items-center" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-muted sm:text-sm">
          {pricingCopy.disclaimer}
        </p>
      </Section>
    </>
  );
}
