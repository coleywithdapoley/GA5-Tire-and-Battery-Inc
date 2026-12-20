import Image from "next/image";
import Link from "next/link";
import { ZipChecker } from "@/components/sections/availability/ZipChecker";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { availabilityCopy } from "@/content/availability";
import { site } from "@/content/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.availability.title,
  description: pageSeo.availability.description,
  path: pageSeo.availability.path,
  keywords: [...pageSeo.availability.keywords],
});

type AvailabilityPageProps = {
  searchParams: Promise<{ zip?: string }>;
};

export default async function AvailabilityPage({
  searchParams,
}: AvailabilityPageProps) {
  const params = await searchParams;
  const initialZip = params.zip?.trim() ?? "";

  return (
    <>
      <PageHero
        eyebrow={availabilityCopy.eyebrow}
        title={availabilityCopy.title}
        subtitle={availabilityCopy.subtitle}
      >
        <Button href="/request">{site.ctas.requestService}</Button>
        <Button href="/contact" variant="secondary">
          {availabilityCopy.mapCta}
        </Button>
      </PageHero>

      <Section className="py-8 sm:py-12">
        <ZipChecker initialZip={initialZip} />
      </Section>

      <Section className="pb-16 pt-0">
        <div className="overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm">
          <Image
            src="/images/ga5-the-box-map.jpg"
            alt="The Box service area map: I-275 west, I-94 south, M-39 east, I-96 north."
            width={1024}
            height={675}
            className="h-auto w-full"
            sizes="(max-width: 1024px) 100vw, 1152px"
          />
          <div className="border-t border-primary/10 px-4 py-4 sm:px-5">
            <p className="text-sm text-muted">
              Standard coverage is The Box: {site.serviceAreaCitiesPlain}.
              Installation outside this area may be available for an additional
              travel fee.
            </p>
            <p className="mt-3">
              <Link
                href="/contact"
                className="text-sm font-bold text-accent hover:underline"
              >
                {availabilityCopy.mapCta}
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
