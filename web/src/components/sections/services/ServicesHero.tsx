import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export function ServicesHero() {
  return (
    <PageHero
      eyebrow="Services"
      title="Tire and battery service you can understand"
      subtitle={`${site.name} focuses on the work drivers need most — tires, batteries, and practical preventive care. We explain what we recommend and why, so you can choose what fits your vehicle and budget.`}
    >
      <Button href="/request">{site.ctas.requestService}</Button>
      <Button href={site.phoneHref} variant="secondary">
        {site.ctas.callNow}
      </Button>
      <Button href="/contact" variant="ghost">
        {site.ctas.contactUs}
      </Button>
    </PageHero>
  );
}
