import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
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
        eyebrow={pricingCopy.tireOffersEyebrow}
        title={pricingCopy.tireOffersTitle}
        subtitle={pricingCopy.tireOffersBody}
      />
      <Section className="pt-4 pb-16 sm:pt-6">
        <div className="mx-auto max-w-4xl">
          <TireSearchWidget />
        </div>
      </Section>
    </>
  );
}
