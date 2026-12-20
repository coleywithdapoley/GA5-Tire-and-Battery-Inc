import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export function ServicesHero() {
  return (
    <PageHero
      eyebrow="Our services"
      title="Mobile installation in The Box"
      subtitle={`The GA5 truck comes to you in ${site.locationLabel}: ${site.serviceAreaCitiesPlain}. Flat repair, jump starts, fuel, and lockouts stay on this page.`}
    >
      <Button href="/availability">Check Your Area</Button>
      <Button href="/request" variant="secondary">
        {site.ctas.requestService}
      </Button>
      <a
        href={site.phoneHref}
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 bg-white px-5 text-sm font-bold text-primary transition-colors hover:bg-red-50 sm:min-h-12"
      >
        {site.phone}
      </a>
    </PageHero>
  );
}
