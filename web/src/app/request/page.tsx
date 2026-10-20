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

type RequestPageProps = {
  searchParams: Promise<{ service?: string }>;
};

export default async function RequestPage({ searchParams }: RequestPageProps) {
  const params = await searchParams;
  const initialService = params.service?.trim() ?? "";

  return (
    <>
      <RequestHero />
      <Section className="pt-4 sm:pt-6">
        <div className="mx-auto max-w-xl">
          <RequestForm initialService={initialService} />
        </div>
      </Section>
      <RequestWhatNext />
      <Section className="pb-16 pt-0">
        <p className="text-center text-sm text-muted sm:text-base">
          Stuck or urgent? Call{" "}
          <a
            href={site.phoneHref}
            className="font-bold text-primary hover:underline"
          >
            {site.phone}
          </a>{" "}
          — faster than waiting on the form.
        </p>
      </Section>
    </>
  );
}
