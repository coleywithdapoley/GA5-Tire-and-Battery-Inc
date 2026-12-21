"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import type { FaqItem } from "@/content/faq";
import { site } from "@/content/site";

type FaqSection = {
  title: string;
  items: readonly FaqItem[];
};

const categoryDetails: Record<
  string,
  {
    title: string;
    image: string;
    description: string;
  }
> = {
  "About GA5 Tire & Battery": {
    title: "About GA5 Tire & Battery",
    image: "/images/faq-about-ga5.png",
    description: "Learn about our company and services.",
  },

  "Shopping for Tires": {
    title: "Shopping for Tires",
    image: "/images/faq-shopping-tires.png",
    description: "Tire brands, sizes and purchasing options.",
  },

  "Shopping for Batteries": {
    title: "Shopping for Batteries",
    image: "/images/faq-shopping-batteries.png",
    description: "Battery selection and replacement.",
  },

  "Ordering & Customer Support": {
    title: "Ordering & Customer Support",
    image: "/images/faq-customer-support.png",
    description: "Get assistance with your purchase.",
  },

  "Payments, Financing & Special Offers": {
    title: "Payments & Special Offers",
    image: "/images/faq-payments-offers.png",
    description: "Payment options, financing and rebates.",
  },

  "Shipping, Returns & Warranties": {
    title: "Shipping, Returns & Warranties",
    image: "/images/faq-shipping-returns.png",
    description: "Delivery, tracking and product support.",
  },

  "Mobile Installation & Service Coverage": {
    title: "Mobile Installation",
    image: "/images/faq-mobile-installation.png",
    description: "Pricing, service coverage and scheduling.",
  },

  "Roadside Assistance": {
    title: "Roadside Assistance",
    image: "/images/faq-roadside-assistance.png",
    description: "Unexpected vehicle assistance.",
  },
};

export function FaqBrowser({
  sections,
}: {
  sections: readonly FaqSection[];
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(
    sections[0]?.title ?? ""
  );

  const resultsRef = useRef<HTMLDivElement>(null);
  const needle = query.trim().toLowerCase();

  const visible = useMemo(
    () =>
      sections
        .filter(
          (section) =>
            needle || !selected || section.title === selected
        )
        .map((section) => ({
          ...section,
          items: section.items.filter((item) => {
            if (!needle) return true;

            return (
              item.question.toLowerCase().includes(needle) ||
              item.answer.toLowerCase().includes(needle) ||
              section.title.toLowerCase().includes(needle)
            );
          }),
        }))
        .filter((section) => section.items.length > 0),
    [needle, sections, selected]
  );

  const resultCount = visible.reduce(
    (total, section) => total + section.items.length,
    0
  );

  function selectCategory(title: string) {
    setSelected(title);
    setQuery("");

    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  return (
    <div className="mx-auto max-w-7xl">

      {/* SEARCH BAR */}

      <div className="rounded-2xl bg-primary p-5 text-white shadow-lg sm:p-8">

        <h2 className="font-display text-xl font-extrabold uppercase sm:text-2xl">
          Find an Answer
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-white/80">
          Search our frequently asked questions or choose
          a topic below.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">

          <input
            type="search"
            aria-label="Search frequently asked questions"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tires, batteries, shipping, pricing..."
            className="min-w-0 flex-1 rounded-xl border-2 border-transparent bg-white px-4 py-4 text-base text-primary outline-none placeholder:text-slate-400 focus:border-accent"
          />

          <button
            type="button"
            onClick={() =>
              resultsRef.current?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="rounded-xl bg-accent px-8 py-4 text-sm font-extrabold uppercase tracking-wide text-white transition hover:brightness-90"
          >
            Search Questions
          </button>

        </div>
      </div>

      {/* FAQ CATEGORY CARDS */}

      <div className="mt-10">

        <div className="mb-6 border-l-4 border-accent pl-4">

          <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
            Browse Help Topics
          </h2>

          <p className="mt-1 text-sm text-muted">
            Select a category to explore your questions.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">

          {sections.map((section) => {
            const category = categoryDetails[section.title];

            const active =
              !needle && selected === section.title;

            return (
              <button
                key={section.title}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(section.title)}
                className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg ${
                  active
                    ? "border-accent ring-2 ring-accent/20"
                    : "border-primary/10"
                }`}
              >

                {category && (
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100">

                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                  </div>
                )}

                <div className="h-1 w-full bg-accent" />

                <div className="flex flex-1 flex-col p-4 sm:p-5">

                  <h3 className="font-display text-base font-extrabold leading-snug text-primary">
                    {category?.title ?? section.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {category?.description ??
                      "Explore frequently asked questions."}
                  </p>

                  <span className="mt-4 text-sm font-extrabold text-accent">
                    Explore Questions →
                  </span>

                </div>

              </button>
            );
          })}

        </div>
      </div>

      {/* QUESTIONS AND ANSWERS */}

      <div
        ref={resultsRef}
        className="mt-12 scroll-mt-32"
      >

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">

          <div>

            <div className="rounded-t-xl bg-primary px-5 py-4 text-white">

              <h2 className="font-display text-xl font-extrabold uppercase tracking-tight">
                {needle
                  ? "Search Results"
                  : "Frequently Asked Questions"}
              </h2>

              <p
                aria-live="polite"
                className="mt-1 text-sm text-white/80"
              >
                {resultCount}{" "}
                {resultCount === 1 ? "question" : "questions"}
              </p>

            </div>

            <div className="rounded-b-xl border border-primary/10 bg-white p-4 shadow-sm sm:p-6">

              {visible.length === 0 ? (

                <div className="py-8 text-center">

                  <h3 className="text-lg font-bold text-primary">
                    No matching questions
                  </h3>

                  <p className="mt-2 text-sm text-muted">
                    Try a different search or contact our
                    customer support team.
                  </p>

                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="mt-4 font-bold text-accent hover:underline"
                  >
                    Clear Search
                  </button>

                </div>

              ) : (

                <div className="space-y-8">

                  {visible.map((section) => (

                    <section key={section.title}>

                      <h3 className="mb-4 border-l-4 border-accent pl-3 font-display text-lg font-extrabold uppercase text-primary sm:text-xl">
                        {section.title}
                      </h3>

                      <div className="space-y-3">

                        {section.items.map((item) => (

                          <details
                            key={item.question}
                            className="group overflow-hidden rounded-lg border border-primary/10 bg-white transition-colors open:border-accent/30 open:bg-red-50/40"
                          >

                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-sm font-bold text-primary marker:content-none sm:text-base [&::-webkit-details-marker]:hidden">

                              <span>
                                {item.question}
                              </span>

                              <span
                                aria-hidden="true"
                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-bold text-white transition-transform group-open:rotate-45"
                              >
                                +
                              </span>

                            </summary>

                            <p className="border-t border-primary/5 px-4 pb-5 pt-4 text-sm leading-relaxed text-muted sm:text-base">
                              {item.answer}
                            </p>

                          </details>

                        ))}

                      </div>

                    </section>

                  ))}

                </div>

              )}

            </div>
          </div>

          {/* CUSTOMER SUPPORT SIDEBAR */}

          <aside className="space-y-5">

            <div className="overflow-hidden rounded-xl bg-accent p-6 text-white shadow-md">

              <h2 className="font-display text-2xl font-extrabold uppercase">
                Still Need Help?
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Our customer support team is available
                to help with product questions, orders
                and mobile installation.
              </p>

              <a
                href={site.phoneHref}
                className="mt-5 block rounded-lg bg-white px-4 py-3 text-center font-extrabold text-accent transition hover:bg-slate-100"
              >
                Call {site.phone}
              </a>

              <a
                href="/contact"
                className="mt-3 block rounded-lg border border-white/60 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10"
              >
                Contact Customer Support
              </a>

              <p className="mt-5 text-center text-xs font-semibold text-white/90">
                8 AM – 8 PM · Seven Days a Week
              </p>

            </div>

            <div className="overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm">

              <h3 className="bg-primary px-5 py-4 font-display text-lg font-extrabold uppercase text-white">
                Quick Links
              </h3>

              <div className="divide-y divide-primary/10">

                {[
                  {
                    title: "Shop Tires",
                    href: "/shop/tires",
                  },
                  {
                    title: "Shop Batteries",
                    href: "/shop/batteries",
                  },
                  {
                    title: "Service Pricing",
                    href: "/pricing",
                  },
                  {
                    title: "Check Your Area",
                    href: "/availability",
                  },
                  {
                    title: "Current Deals & Rebates",
                    href: "/deals",
                  },
                  {
                    title: "Request Service",
                    href: "/request",
                  },
                ].map((link) => (

                  <a
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-primary transition hover:bg-red-50 hover:text-accent"
                  >

                    {link.title}

                    <span className="text-accent">
                      →
                    </span>

                  </a>

                ))}

              </div>

            </div>

          </aside>

        </div>
      </div>
    </div>
  );
}
