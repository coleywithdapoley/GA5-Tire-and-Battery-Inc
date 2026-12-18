import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: pageSeo.about.title,
    description: pageSeo.about.description,
    path: pageSeo.about.path,
    keywords: [...pageSeo.about.keywords],
  }),
  title: {
    absolute: `${pageSeo.about.title} | ${site.name}`,
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="GA5 Tire and Battery Inc"
        title="About"
        subtitle="Tires ordered on this site, with nationwide shipping and mobile installation in select areas."
      >
        <Button href="/shop/tires">{site.ctas.shopTires}</Button>
        <Button href={site.phoneHref} variant="secondary">
          Call or text {site.phone}
        </Button>
      </PageHero>
      <Section className="py-8 sm:py-12">
        <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
          <p>
            GA5 Tire and Battery Inc is based in {site.address.city}, {site.address.state}{" "}
            {site.address.postalCode}. Shop tires on this site. The card is not
            charged until the product ships.
          </p>
          <p>
            Mobile installation is available in select areas. The Box runs from
            I-275 on the west, I-94 on the south, M-39 on the east, and I-96 on
            the north: {site.serviceAreaCitiesPlain}.
          </p>
          <p>
            Call or text{" "}
            <a href={site.phoneHref} className="font-semibold text-primary hover:text-accent">
              {site.phone}
            </a>{" "}
            or email{" "}
            <a href={site.emailHref} className="font-semibold text-primary hover:text-accent">
              {site.email}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
