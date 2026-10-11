import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export function ServicesHero() {
  return (
    <PageHero
      eyebrow="Mobile services"
      title="Tap what you need — we come to you"
      subtitle={`Roadside and mobile tire and battery help across ${site.locationLabel}. No shop wait. Tell us where you are and what went wrong.`}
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
