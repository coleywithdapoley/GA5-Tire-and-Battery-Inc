import { pricingCopy } from "@/content/pricing";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export function PricingHero() {
  return (
    <PageHero
      eyebrow={pricingCopy.eyebrow}
      title={pricingCopy.title}
      subtitle={pricingCopy.subtitle}
    >
      <Button href="/request">{site.ctas.requestService}</Button>
      <a
        href={site.phoneHref}
        className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary/20 bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-surface-muted"
      >
        {site.phone}
      </a>
    </PageHero>
  );
}
