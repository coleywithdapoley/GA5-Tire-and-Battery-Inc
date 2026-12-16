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
        <div className="mx-auto max-w-3xl space-y-10">
          {faqSections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-2xl">
                {section.title}
              </h2>
              <div className="mt-4 divide-y divide-primary/10 overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm">
                {section.items.map((item) => (
                  <details key={item.question} className="group px-4 py-1 sm:px-6">
                    <summary className="cursor-pointer list-none py-3 text-sm font-bold text-primary marker:content-none sm:py-4 sm:text-base [&::-webkit-details-marker]:hidden">
                      <span className="flex items-start justify-between gap-4">
                        {item.question}
                        <span
                          aria-hidden
                          className="mt-0.5 shrink-0 text-accent transition-transform group-open:rotate-45"
                        >
                          +
                        </span>
                      </span>
                    </summary>
                    <p className="pb-4 text-sm leading-relaxed text-muted sm:text-base">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
