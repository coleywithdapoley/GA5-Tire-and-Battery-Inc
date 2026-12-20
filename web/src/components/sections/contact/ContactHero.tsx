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
      <Button href="/availability">Check Your Area</Button>
      <Button href="/request" variant="secondary">
        {site.ctas.requestService}
      </Button>
      <a
        href={site.phoneHref}
        className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary/20 bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-surface-muted"
      >
        {site.phone}
      </a>
    </PageHero>
  );
}
