import { RequestForm } from "@/components/sections/request/RequestForm";
import { RequestHero } from "@/components/sections/request/RequestHero";
import { RequestWhatNext } from "@/components/sections/request/RequestWhatNext";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.request.title,
  description: pageSeo.request.description,
  path: pageSeo.request.path,
  keywords: [...pageSeo.request.keywords],
});

export default function RequestPage() {
  return (
    <>
      <RequestHero />
      <Section className="pt-4 sm:pt-6">
        <div className="mx-auto max-w-xl">
          <RequestForm />
        </div>
      </Section>
      <RequestWhatNext />
      <Section className="pb-16 pt-0">
        <p className="text-center text-base text-muted">
          Urgent? Call{" "}
          <a
            href={site.phoneHref}
            className="font-semibold text-primary hover:underline"
          >
            {site.phone}
          </a>
        </p>
      </Section>
    </>
  );
}
