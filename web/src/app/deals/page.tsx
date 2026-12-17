import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { pricingCopy } from "@/content/pricing";
import { site } from "@/content/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: pageSeo.deals.title,
    description: pageSeo.deals.description,
    path: pageSeo.deals.path,
    keywords: [...pageSeo.deals.keywords],
  }),
  title: {
    absolute: `${pageSeo.deals.title} | ${site.name}`,
  },
};

export default function DealsPage() {
  return (
    <>
      <PageHero
        eyebrow={pricingCopy.tireCouponEyebrow}
        title={pricingCopy.tireCouponTitle}
        subtitle={pricingCopy.tireCouponBody}
      >
        <Button href="/shop/tires">{site.ctas.shopTires}</Button>
        <Button href="/pricing" variant="secondary">
          See pricing
        </Button>
      </PageHero>
      <Section className="py-8 sm:py-12">
        <div className="mx-auto max-w-2xl rounded-xl border border-primary/10 bg-white px-4 py-5 shadow-sm sm:px-8 sm:py-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
            The Box
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-primary">
            {pricingCopy.boxPromoTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {pricingCopy.boxPromoBody}
          </p>
          <p className="mt-3 text-sm font-semibold text-primary">
            Inside The Box: {site.serviceAreaCitiesPlain}.
          </p>
          <div className="mt-6">
            <Button href="/shop/batteries" variant="secondary">
              {site.ctas.shopBatteries}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
