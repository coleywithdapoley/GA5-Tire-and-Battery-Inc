import Link from "next/link";
import { FaqBrowser } from "@/components/sections/faq/FaqBrowser";
import { Section } from "@/components/ui/Section";
import { faqItems, faqSections } from "@/content/faq";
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd()).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* HELP CENTER HERO */}

      <section
        style={{
          backgroundColor: "#0B1F3A",
          color: "#FFFFFF",
        }}
        className="relative overflow-hidden border-b-4 border-accent px-5 py-10 sm:px-8 sm:py-14"
      >

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full bg-red-600/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl text-center">

          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-white/90 sm:text-sm">
            GA5 Tire & Battery Help Center
          </p>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent" />

          <h1 className="mt-5 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-5xl">
            How Can We Help You?
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-lg">
            Get answers about shopping for tires and
            batteries, placing orders, shipping,
            promotions and professional mobile
            installation. Our customer support team
            is here to help.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href={site.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-7 py-3 text-sm font-extrabold uppercase text-white transition hover:brightness-90"
            >
              Call {site.phone}
            </a>

            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white px-7 py-3 text-sm font-bold uppercase text-white transition hover:bg-white hover:text-primary"
            >
              Contact Customer Support
            </Link>

          </div>

        </div>

      </section>

      {/* CUSTOMER SUPPORT INFORMATION */}

      <Section className="py-6 sm:py-8">

        <div className="grid grid-cols-1 divide-y divide-primary/10 overflow-hidden rounded-xl border border-primary/10 border-t-4 border-t-accent bg-white shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">

          <div className="px-5 py-5 text-center">

            <h2 className="font-display text-sm font-extrabold uppercase text-accent">
              Customer Support Hours
            </h2>

            <p className="mt-2 text-lg font-extrabold text-primary">
              8 AM – 8 PM
            </p>

            <p className="mt-1 text-sm text-muted">
              Seven days a week
            </p>

          </div>

          <div className="px-5 py-5 text-center">

            <h2 className="font-display text-sm font-extrabold uppercase text-accent">
              Nationwide Shopping
            </h2>

            <p className="mt-2 text-lg font-extrabold text-primary">
              Shop With Confidence
            </p>

            <Link
              href="/shop/tires"
              className="mt-1 inline-block text-sm font-bold text-accent hover:underline"
            >
              Explore Tires →
            </Link>

          </div>

          <div className="px-5 py-5 text-center">

            <h2 className="font-display text-sm font-extrabold uppercase text-accent">
              Mobile Installation
            </h2>

            <p className="mt-2 text-lg font-extrabold text-primary">
              Metro Detroit, Michigan
            </p>

            <Link
              href="/availability"
              className="mt-1 inline-block text-sm font-bold text-accent hover:underline"
            >
              Check Your Area →
            </Link>

          </div>

        </div>

      </Section>

      {/* INTERACTIVE FAQ HELP CENTER */}

      <Section className="pb-12 pt-4 sm:pb-16 sm:pt-6">

        <FaqBrowser sections={faqSections} />

      </Section>

      {/* BOTTOM CALL TO ACTION */}

      <section
        style={{
          backgroundColor: "#C8102E",
          color: "#FFFFFF",
        }}
        className="px-5 py-10 sm:px-8 sm:py-12"
      >

        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">

          <div>

            <h2 className="font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              Ready to Get Started?
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              Shop for your next set of tires, find a
              replacement battery or request professional
              mobile installation.
            </p>

          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">

            <Link
              href="/shop/tires"
              className="rounded-lg bg-white px-6 py-3 text-center text-sm font-extrabold text-accent transition hover:bg-slate-100"
            >
              Shop Tires
            </Link>

            <Link
              href="/shop/batteries"
              style={{ backgroundColor: "#0B1F3A" }}
              className="rounded-lg px-6 py-3 text-center text-sm font-extrabold text-white transition hover:brightness-125"
            >
              Shop Batteries
            </Link>

            <Link
              href="/request"
              className="rounded-lg border-2 border-white px-6 py-3 text-center text-sm font-extrabold text-white transition hover:bg-white hover:text-accent"
            >
              Request Service
            </Link>

          </div>

        </div>

      </section>

    </>
  );
}
