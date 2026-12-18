import { ServicesGrid } from "@/components/sections/services/ServicesGrid";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesReassurance } from "@/components/sections/services/ServicesReassurance";
import { mobileServices } from "@/content/services";
import { site } from "@/content/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";
import Link from "next/link";
import { Section } from "@/components/ui/Section";

export const metadata = createPageMetadata({
  title: pageSeo.services.title,
  description: pageSeo.services.description,
  path: pageSeo.services.path,
  keywords: [...pageSeo.services.keywords],
});

export default function ServicesPage() {
  return (
    <>
      <div id="installation" className="scroll-mt-36">
        <ServicesHero />
      </div>
      <Section className="pb-0 pt-6 sm:pt-8">
        <p className="text-center text-sm text-muted">
          The GA5 truck comes to you in The Box around Inkster.
        </p>
      </Section>
      <ServicesGrid services={mobileServices} />
      <ServicesReassurance />
      <Section className="pb-16 pt-0">
        <p className="text-center text-base text-muted">
          Ready for help?{" "}
          <Link href="/request" className="font-semibold text-accent hover:underline">
            {site.ctas.requestService}
          </Link>
          {" · "}
          <a href={site.phoneHref} className="font-semibold text-primary hover:underline">
            {site.phone}
          </a>
        </p>
      </Section>
    </>
  );
}
