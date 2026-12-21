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
  searchParams: Promise<{
    service?: string;
    quantity?: string;
    zip?: string;
    source?: string;
  }>;
};

export default async function RequestPage({
  searchParams,
}: RequestPageProps) {
  const params = await searchParams;

  const initialService =
    typeof params.service === "string"
      ? params.service.trim()
      : "";

  const initialQuantity =
    typeof params.quantity === "string" &&
    ["1", "2", "3", "4"].includes(params.quantity)
      ? params.quantity
      : "";

  const initialZip =
    typeof params.zip === "string" &&
    /^\d{5}$/.test(params.zip)
      ? params.zip
      : "";

  const initialSource =
    typeof params.source === "string" &&
    ["ga5", "third-party"].includes(params.source)
      ? params.source
      : "";

  return (
    <>
      <RequestHero />

      <Section className="pt-4 sm:pt-6">
        <div className="mx-auto max-w-xl">
          <RequestForm
            initialService={initialService}
            initialQuantity={initialQuantity}
            initialZip={initialZip}
            initialSource={initialSource}
          />
        </div>
      </Section>

      <RequestWhatNext />

      <Section className="pb-16 pt-0">
        <p className="text-center text-sm text-muted sm:text-base">
          Need immediate assistance? Call{" "}
          <a
            href={site.phoneHref}
            className="font-bold text-primary hover:underline"
          >
            {site.phone}
          </a>
          .
        </p>
      </Section>
    </>
  );
}
