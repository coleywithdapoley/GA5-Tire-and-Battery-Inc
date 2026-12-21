import Link from "next/link";
import { pricingFaqs } from "@/content/pricing";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function PricingFaq() {
  return (
    <Section className="bg-surface-muted py-12 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">
            Helpful Information
          </p>

          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-primary sm:text-4xl">
            Pricing Frequently Asked Questions
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted">
            Have questions about installation costs, mobile
            service fees or promotional offers? Find answers
            before scheduling your service.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {pricingFaqs.map((faq) => (
            <details
              key={faq.question}
              className="group overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-primary/5 sm:px-7 [&::-webkit-details-marker]:hidden">
                <h3 className="text-sm font-bold leading-relaxed text-primary sm:text-base">
                  {faq.question}
                </h3>

                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-muted text-xl font-bold text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <div className="border-t border-primary/10 px-5 py-5 sm:px-7">
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-primary/10 bg-white p-6 text-center shadow-sm sm:p-8">
          <h3 className="font-display text-2xl font-extrabold uppercase text-primary">
            Still Have Questions?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Contact GA5 Tire & Battery for assistance with
            service pricing, product purchases, installation
            availability or a custom estimate.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={site.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Call {site.phone}
            </a>

            <Link
              href="/faq"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary/20 bg-white px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-surface-muted"
            >
              View All FAQs
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
