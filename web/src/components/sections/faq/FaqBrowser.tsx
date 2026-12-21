"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { FaqItem } from "@/content/faq";
import { site } from "@/content/site";

type FaqSection = {
  title: string;
  items: readonly FaqItem[];
};

const categoryDescriptions: Record<string, string> = {
  "About GA5 Tire & Battery":
    "Learn about our company and services.",

  "Shopping for Tires":
    "Tire sizes, brands and purchasing options.",

  "Shopping for Batteries":
    "Battery selection, replacement and ordering.",

  "Ordering & Customer Support":
    "Order assistance and contacting our team.",

  "Payments, Financing & Special Offers":
    "Payment options, discounts and rebates.",

  "Shipping, Returns & Warranties":
    "Delivery, tracking and product support.",

  "Mobile Installation & Service Coverage":
    "Installation prices, coverage and scheduling.",

  "Roadside Assistance":
    "Available vehicle assistance services.",
};

export function FaqBrowser({
  sections,
}: {
  sections: readonly FaqSection[];
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const needle = query.trim().toLowerCase();

  const visible = useMemo(
    () =>
      sections
        .filter(
          (section) =>
            selectedCategory === "all" ||
            section.title === selectedCategory,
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
    [needle, sections, selectedCategory],
  );

  const resultCount = visible.reduce(
    (total, section) => total + section.items.length,
    0,
  );

  function resetFilters() {
    setQuery("");
    setSelectedCategory("all");
  }

  return (
    <div className="mx-auto max-w-7xl">

      {/* SEARCH CENTER */}

      <div className="rounded-2xl border-t-8 border-accent bg-primary px-6 py-8 text-white shadow-md sm:px-10 sm:py-10">

        <h2 className="text-center font-display text-2xl font-extrabold uppercase sm:text-3xl">
          Find the Answers You Need
        </h2>

        <p className="mt-3 text-center text-sm leading-relaxed text-white/90 sm:text-base">
          Search our frequently asked questions or
          choose a category below.
        </p>

        <div className="mx-auto mt-6 max-w-3xl">

          <label
            htmlFor="faq-search"
            className="block text-sm font-bold text-white"
          >
            Search FAQs
          </label>

          <div className="mt-2 flex flex-col gap-2 sm:flex-row">

            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              placeholder="Try shipping, installation, rebates or payments..."
              className="min-h-14 min-w-0 flex-1 rounded-xl border-2 border-transparent bg-white px-5 py-4 text-base text-primary outline-none focus:border-accent focus:ring-2 focus:ring-accent"
            />

            {(query || selectedCategory !== "all") && (

              <button
                type="button"
                onClick={resetFilters}
                className="min-h-14 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white hover:bg-accent-dark"
              >
                Clear Filters
              </button>

            )}

          </div>

        </div>

      </div>

      {/* CATEGORY SELECTION */}

      <div className="mt-12">

        <h2 className="text-center font-display text-3xl font-extrabold uppercase tracking-tight text-primary">
          What Do You Need Help With?
        </h2>

        <div className="mx-auto mt-4 h-1.5 w-20 rounded-full bg-accent" />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {sections.map((section) => (

            <button
              key={section.title}
              type="button"
              aria-pressed={
                selectedCategory === section.title
              }
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === section.title
                    ? "all"
                    : section.title,
                )
              }
              className={`flex min-h-36 flex-col items-start rounded-xl border p-5 text-left shadow-sm transition-colors ${
                selectedCategory === section.title
                  ? "border-accent bg-accent text-white"
                  : "border-primary/10 border-l-4 border-l-accent bg-white text-primary hover:border-accent hover:bg-accent/5"
              }`}
            >

              <h3 className="text-base font-extrabold sm:text-lg">
                {section.title}
              </h3>

              <p
                className={`mt-3 text-sm leading-relaxed ${
                  selectedCategory === section.title
                    ? "text-white/90"
                    : "text-muted"
                }`}
              >
                {categoryDescriptions[section.title] ??
                  "Explore frequently asked questions."}
              </p>

              <span
                className={`mt-auto pt-4 text-xs font-bold ${
                  selectedCategory === section.title
                    ? "text-white"
                    : "text-accent"
                }`}
              >
                {section.items.length} Questions &rarr;
              </span>

            </button>

          ))}

        </div>

        <div className="mt-6 flex justify-center">

          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`inline-flex min-h-12 items-center justify-center rounded-lg border-2 px-7 py-3 text-sm font-bold transition-colors ${
              selectedCategory === "all"
                ? "border-accent bg-accent text-white"
                : "border-accent bg-white text-accent hover:bg-accent/5"
            }`}
          >
            View All Questions
          </button>

        </div>

      </div>

      {/* QUESTION RESULTS */}

      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">

        <div className="min-w-0">

          <div className="mb-6 rounded-xl border-l-4 border-accent bg-surface-muted p-5">

            <h2 className="font-display text-xl font-extrabold uppercase text-primary sm:text-2xl">
              {selectedCategory === "all"
                ? "Frequently Asked Questions"
                : selectedCategory}
            </h2>

            <p
              aria-live="polite"
              className="mt-2 text-sm font-semibold text-accent"
            >
              {resultCount} {resultCount === 1 ? "question" : "questions"} available
            </p>

          </div>

          {visible.length === 0 ? (

            <div className="rounded-xl border border-primary/10 bg-white p-7 text-center shadow-sm">

              <h3 className="text-xl font-extrabold text-primary">
                No Matching Questions
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Try another keyword, view all categories
                or contact our customer support team.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white hover:bg-accent-dark"
              >
                Clear Search & Filters
              </button>

            </div>

          ) : (

            <div className="space-y-9">

              {visible.map((section) => (

                <section key={section.title}>

                  {selectedCategory === "all" && (

                    <h3 className="border-l-4 border-accent pl-4 font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-2xl">
                      {section.title}
                    </h3>

                  )}

                  <div className="mt-4 space-y-3">

                    {section.items.map((item) => (

                      <details
                        key={item.question}
                        className="group overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm open:border-accent/40"
                      >

                        <summary className="cursor-pointer list-none px-5 py-5 text-sm font-bold text-primary transition-colors hover:bg-accent/5 group-open:text-accent sm:text-base [&::-webkit-details-marker]:hidden">

                          <span className="flex items-center justify-between gap-4">

                            <span>
                              {item.question}
                            </span>

                            <span
                              aria-hidden="true"
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-extrabold text-white transition-transform group-open:rotate-45"
                            >
                              +
                            </span>

                          </span>

                        </summary>

                        <div className="border-t border-primary/10 px-5 py-5">

                          <p className="text-sm leading-relaxed text-muted sm:text-base">
                            {item.answer}
                          </p>

                        </div>

                      </details>

                    ))}

                  </div>

                </section>

              ))}

            </div>

          )}

        </div>

        {/* CUSTOMER SUPPORT SIDEBAR */}

        <aside className="space-y-6">

          <div className="rounded-2xl bg-accent p-6 text-white shadow-sm sm:p-8">

            <h3 className="font-display text-2xl font-extrabold uppercase">
              Need Personal Assistance?
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-white/95">
              Our customer support team can assist you
              with product questions, service requests
              and order inquiries.
            </p>

            <a
              href={site.phoneHref}
              className="mt-6 flex min-h-12 w-full items-center justify-center rounded-lg bg-white px-5 py-3 text-center text-sm font-extrabold text-accent hover:bg-white/90"
            >
              Call {site.phone}
            </a>

            <a
              href={site.smsHref}
              className="mt-3 flex min-h-12 w-full items-center justify-center rounded-lg border-2 border-white/70 px-5 py-3 text-center text-sm font-bold text-white hover:bg-white/10"
            >
              Text Our Team
            </a>

            <p className="mt-5 text-center text-sm leading-relaxed text-white/90">
              8 AM – 8 PM
              <br />
              Seven Days a Week
            </p>

          </div>

          {/* QUICK LINKS */}

          <div className="rounded-2xl border border-primary/10 border-t-4 border-t-accent bg-white p-6 shadow-sm">

            <h3 className="font-display text-xl font-extrabold uppercase text-primary">
              Helpful Links
            </h3>

            <div className="mt-4 divide-y divide-primary/10">

              {[
                {
                  label: "Shop Tires Online",
                  href: "/shop/tires",
                },
                {
                  label: "Shop Batteries",
                  href: "/shop/batteries",
                },
                {
                  label: "View Service Pricing",
                  href: "/pricing",
                },
                {
                  label: "Check Your Area",
                  href: "/availability",
                },
                {
                  label: "Request Mobile Service",
                  href: "/request",
                },
                {
                  label: "Deals & Rebates",
                  href: "/deals",
                },
                {
                  label: "Contact Us",
                  href: "/contact",
                },
              ].map((link) => (

                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between gap-3 py-4 text-sm font-bold text-primary transition-colors hover:text-accent"
                >

                  {link.label}

                  <span
                    aria-hidden="true"
                    className="text-lg text-accent"
                  >
                    &rarr;
                  </span>

                </Link>

              ))}

            </div>

          </div>

          {/* MOBILE SERVICE INFORMATION */}

          <div className="rounded-2xl border border-primary/10 bg-surface-muted p-6">

            <h3 className="font-display text-xl font-extrabold uppercase text-primary">
              Planning an Installation?
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              Check service availability, estimate your
              costs and request an appointment.
            </p>

            <Link
              href="/pricing#price-estimator"
              className="mt-5 flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-5 py-3 text-center text-sm font-bold text-white hover:bg-accent-dark"
            >
              Estimate My Service Cost
            </Link>

          </div>

        </aside>

      </div>

    </div>
  );
}
