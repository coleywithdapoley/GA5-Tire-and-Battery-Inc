import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export function ServicesHero() {
  return (
    <PageHero
      eyebrow="Our services"
      title="Tap what you need — we come to you"
      subtitle={`Roadside and mobile tire & battery help across ${site.locationLabel}. No shop wait.`}
    >
      <Button href="/request">{site.ctas.requestService}</Button>
      <a
        href={site.phoneHref}
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 bg-white px-5 text-sm font-bold text-primary transition-colors hover:bg-red-50 sm:min-h-12"
      >
        {site.phone}
      </a>
    </PageHero>
  );
}
