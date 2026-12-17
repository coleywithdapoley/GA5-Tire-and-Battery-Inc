import { OrderRequestForm } from "@/components/sections/shop/OrderRequestForm";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { shopCopy } from "@/content/catalog";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.shopTires.title,
  description: pageSeo.shopTires.description,
  path: pageSeo.shopTires.path,
  keywords: [...pageSeo.shopTires.keywords],
});

export default function ShopTiresPage() {
  return (
    <>
      <PageHero
        eyebrow={shopCopy.tire.eyebrow}
        title={shopCopy.tire.title}
        subtitle={shopCopy.tire.subtitle}
      />
      <Section className="pt-4 pb-10 sm:pt-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Search tires
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Find your tire size
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
            Search tires by size below. Each manufacturer rebate is listed on
            Deals, and the matching tire in this search shows that same offer.
            Need help choosing, or can&apos;t find your size? Send a request and
            we will confirm your tires and install time.
          </p>
          <div className="mt-6">
            <TireSearchWidget />
          </div>
        </div>
      </Section>
      <Section className="pt-0 pb-16">
        <div id="tire-request" className="mx-auto max-w-xl scroll-mt-24">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Can&apos;t find it? Send a request
          </h2>
          <OrderRequestForm kind="tire" />
        </div>
      </Section>
    </>
  );
}
