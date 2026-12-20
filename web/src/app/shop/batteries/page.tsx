import { OrderRequestForm } from "@/components/sections/shop/OrderRequestForm";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { shopCopy } from "@/content/catalog";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.shopBatteries.title,
  description: pageSeo.shopBatteries.description,
  path: pageSeo.shopBatteries.path,
  keywords: [...pageSeo.shopBatteries.keywords],
});

export default function ShopBatteriesPage() {
  return (
    <>
      <PageHero
        eyebrow={shopCopy.battery.eyebrow}
        title={shopCopy.battery.title}
        subtitle={shopCopy.battery.subtitle}
      >
        <Button href="/availability" variant="secondary">
          Check your area
        </Button>
      </PageHero>
      <Section className="pt-4 pb-16 sm:pt-6">
        <div className="mx-auto max-w-xl">
          <OrderRequestForm kind="battery" />
        </div>
      </Section>
    </>
  );
}
