import Image from "next/image";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pricingCopy } from "@/content/pricing";
import { site } from "@/content/site";
import { tireOfferCopy, tireOffers } from "@/content/tireOffers";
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
        eyebrow={tireOfferCopy.eyebrow}
        title={tireOfferCopy.title}
        subtitle={tireOfferCopy.intro}
      />
      <Section className="pt-4 pb-16 sm:pt-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
            Manufacturer rebates
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {tireOffers.map((offer) => (
              <li
                key={offer.id}
                className="rounded-xl border-2 border-accent bg-white px-4 py-5 shadow-sm sm:px-6 sm:py-6"
              >
                <Image
                  src={offer.logo}
                  alt={`${offer.brand} logo`}
                  width={250}
                  height={40}
                  className="h-8 w-auto max-w-[11rem] object-contain object-left"
                />
                <h2 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-tight text-primary">
                  {offer.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {offer.detail}
                </p>
                <p className="mt-3 text-sm font-semibold text-primary">{offer.dates}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-xl border border-primary/10 bg-white px-4 py-5 shadow-sm sm:px-8 sm:py-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
            Mobile Battery Installation
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-primary">
              {pricingCopy.boxPromoTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {pricingCopy.boxPromoBody}
            </p>
            <p className="mt-3 text-sm font-semibold text-primary">
              Eligible Installation Areas: {site.serviceAreaCitiesPlain}.
            </p>
            <div className="mt-6">
              <Button href="/shop/batteries" variant="secondary">
                {site.ctas.shopBatteries}
              </Button>
            </div>
          </div>
          <div id="tire-search" className="mt-8 scroll-mt-24">
            <TireSearchWidget />
          </div>
        </div>
      </Section>
    </>
  );
}
