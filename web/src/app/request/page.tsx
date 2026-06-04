import { PageCTA } from "@/components/sections/PageCTA";
import { RequestForm } from "@/components/sections/request/RequestForm";
import { RequestHero } from "@/components/sections/request/RequestHero";
import { RequestWhatNext } from "@/components/sections/request/RequestWhatNext";
import { requestCopy } from "@/content/request";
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
      <Section>
        <div className="mx-auto max-w-3xl">
          <RequestForm />
        </div>
      </Section>
      <RequestWhatNext />
      <PageCTA
        layout="panel"
        tone="muted"
        title={requestCopy.callPrompt}
        subtitle={`Speak with our team at our Duluth shop. We are happy to help you choose the right tire or battery service.`}
        showContactLink
      />
    </>
  );
}
