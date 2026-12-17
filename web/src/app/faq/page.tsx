import { FaqBrowser } from "@/components/sections/faq/FaqBrowser";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { faqCopy, faqItems, faqSections } from "@/content/faq";
import { site } from "@/content/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: pageSeo.faq.title,
    description: pageSeo.faq.description,
    path: pageSeo.faq.path,
    keywords: [...pageSeo.faq.keywords],
  }),
  title: {
    absolute: `${pageSeo.faq.title} | ${site.name}`,
  },
};

function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
      <PageHero
        eyebrow={faqCopy.eyebrow}
        title={faqCopy.title}
        subtitle={faqCopy.subtitle}
      >
        <Button href={site.phoneHref}>Call {site.phone}</Button>
        <Button href="/request" variant="secondary">
          {site.ctas.requestService}
        </Button>
      </PageHero>
      <Section className="py-8 sm:py-12">
        <FaqBrowser sections={faqSections} />
      </Section>
    </>
  );
}
