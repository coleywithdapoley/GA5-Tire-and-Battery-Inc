import { PartnerApplicationForm } from "@/components/sections/partners/PartnerApplicationForm";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { partnersCopy } from "@/content/partners";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.partners.title,
  description: pageSeo.partners.description,
  path: pageSeo.partners.path,
  keywords: [...pageSeo.partners.keywords],
});

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow={partnersCopy.eyebrow}
        title={partnersCopy.title}
        subtitle={partnersCopy.subtitle}
      />
      <Section className="pt-4 pb-16 sm:pt-6">
        <div className="mx-auto max-w-xl">
          <PartnerApplicationForm />
        </div>
      </Section>
    </>
  );
}
