import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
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
          <ul className="grid gap-4 sm:grid-cols-2">
            {tireOffers.map((offer) => (
              <li
                key={offer.id}
                className="rounded-xl border-2 border-accent bg-white px-4 py-5 shadow-sm sm:px-6 sm:py-6"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  {offer.brand}
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-primary">
                  {offer.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {offer.detail}
                </p>
                <p className="mt-3 text-sm font-semibold text-primary">{offer.dates}</p>
              </li>
            ))}
          </ul>
          <div id="tire-search" className="mt-8 scroll-mt-24">
            <TireSearchWidget />
          </div>
        </div>
      </Section>
    </>
  );
}
