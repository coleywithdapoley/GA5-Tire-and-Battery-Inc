import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export function ContactHero() {
  return (
    <PageHero
      eyebrow={contactCopy.heroEyebrow}
      title={contactCopy.heroTitle}
      subtitle={contactCopy.heroSubtitle}
    >
      <Button href={site.phoneHref}>{site.ctas.callNow}</Button>
      <Button href={site.address.mapsHref} variant="secondary">
        {site.ctas.getDirections}
      </Button>
      <Button href="/request" variant="ghost">
        {site.ctas.requestService}
      </Button>
    </PageHero>
  );
}
