import { OrderRequestForm } from "@/components/sections/shop/OrderRequestForm";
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
      <Section className="pt-4 pb-16 sm:pt-6">
        <div className="mx-auto max-w-xl">
          <OrderRequestForm kind="tire" />
        </div>
      </Section>
    </>
  );
}
