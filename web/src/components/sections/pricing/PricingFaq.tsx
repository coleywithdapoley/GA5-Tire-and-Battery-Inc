import Link from "next/link";
import { pricingFaqs } from "@/content/pricing";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function PricingFaq() {
  return (
    <Section className="bg-[#0B1D35] py-12 sm:py-20">

      <div className="mx-auto max-w-5xl">

        {/* FAQ SECTION HEADER */}

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-black uppercase tracking-widest text-[#FF6478]">
            HELPFUL INFORMATION
          </p>

          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            Pricing Frequently Asked Questions
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#CF1235]" />

          <p className="mt-5 text-base leading-relaxed text-[#DCE5F0] sm:text-lg">
            Have questions about installation costs, mobile
            service fees or promotional offers? Find answers
            before scheduling your service.
          </p>

        </div>

        {/* EXPANDABLE FAQ CARDS */}

        <div className="mt-10 space-y-4">

          {pricingFaqs.map((faq) => (

            <details
              key={faq.question}
              className="group overflow-hidden rounded-xl border-2 border-transparent bg-white shadow-md transition-colors open:border-[#CF1235]"
            >

              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-[#E3EAF2] group-open:bg-[#E3EAF2] sm:px-7 [&::-webkit-details-marker]:hidden">

                <h3 className="text-base font-bold leading-relaxed text-[#0B1D35] group-open:text-[#CF1235] sm:text-lg">
                  {faq.question}
                </h3>

                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#CF1235] text-2xl font-bold text-white transition-transform group-open:rotate-45"
                >
                  +
                </span>

              </summary>

              <div className="border-t border-[#CBD5E1] bg-white px-5 py-6 sm:px-7">

                <div className="border-l-4 border-[#CF1235] pl-4">

                  <p className="text-sm leading-relaxed text-[#34465B] sm:text-base">
                    {faq.answer}
                  </p>

                </div>

              </div>

            </details>

          ))}

        </div>

        {/* CUSTOMER SUPPORT CARD */}

        <div className="mt-12 overflow-hidden rounded-2xl bg-white shadow-lg">

          <div className="bg-[#CF1235] px-5 py-4 text-center">

            <p className="text-sm font-black uppercase tracking-widest text-white">
              CUSTOMER SUPPORT
            </p>

          </div>

          <div className="p-6 text-center sm:p-10">

            <h3 className="font-display text-2xl font-extrabold uppercase text-[#0B1D35] sm:text-3xl">
              Still Have Questions?
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#34465B]">
              Contact GA5 Tire & Battery for assistance with
              service pricing, product purchases, installation
              availability or a custom estimate.
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">

              <a
                href={site.phoneHref}
                className="inline-flex min-h-14 items-center justify-center rounded-lg bg-[#CF1235] px-8 py-4 text-base font-extrabold text-white transition-colors hover:bg-[#B91030]"
              >
                Call {site.phone}
              </a>

              <Link
                href="/faq"
                className="inline-flex min-h-14 items-center justify-center rounded-lg bg-[#0B1D35] px-8 py-4 text-base font-extrabold text-white transition-colors hover:bg-[#203B5B]"
              >
                View All FAQs
              </Link>

            </div>

            <p className="mt-6 text-sm font-semibold text-[#34465B]">
              Customer Service: 8 AM – 8 PM, Seven Days a Week
            </p>

          </div>

        </div>

      </div>

    </Section>
  );
}
