import { OrderRequestForm } from "@/components/sections/shop/OrderRequestForm";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { findStockedBrand } from "@/content/brands";
import { shopCopy } from "@/content/catalog";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.shopTires.title,
  description: pageSeo.shopTires.description,
  path: pageSeo.shopTires.path,
  keywords: [...pageSeo.shopTires.keywords],
});

type ShopTiresPageProps = {
  searchParams: Promise<{ brand?: string }>;
};

export default async function ShopTiresPage({ searchParams }: ShopTiresPageProps) {
  const params = await searchParams;
  const brand = findStockedBrand(params.brand);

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
            {brand ? `Find ${brand.name} tires` : "Find your tire size"}
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
            {brand
              ? `Search by vehicle or tire size to see ${brand.name} tires, then choose Add To Cart on the tire you want. Use Cart in the header to return to checkout. If your size is not listed, send a request under the search.`
              : "Search below, then choose Add To Cart on the tire you want. Use Cart in the header to return to checkout. If your size is not listed, send a request under the search."}
          </p>
          <div className="mt-6">
            <TireSearchWidget brandId={brand?.tireWebId} brandName={brand?.name} />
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
