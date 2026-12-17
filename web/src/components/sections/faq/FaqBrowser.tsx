"use client";

import { useMemo, useState } from "react";
import type { FaqItem } from "@/content/faq";
import { site } from "@/content/site";

type FaqSection = {
  title: string;
  items: readonly FaqItem[];
};

export function FaqBrowser({ sections }: { sections: readonly FaqSection[] }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const visible = useMemo(
    () =>
      sections
        .map((section) => ({
          ...section,
          items: section.items.filter((item) => {
            if (!needle) return true;
            return (
              item.question.toLowerCase().includes(needle) ||
              item.answer.toLowerCase().includes(needle)
            );
          }),
        }))
        .filter((section) => section.items.length > 0),
    [needle, sections],
  );

  return (
    <div className="mx-auto max-w-3xl">
      <label className="block">
        <span className="text-sm font-bold text-primary">Search questions</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Delivery, installation, rebates, payment"
          className="mt-2 w-full rounded-lg border border-primary/15 bg-white px-4 py-3 text-base text-primary outline-none focus:border-accent"
        />
      </label>

      {visible.length === 0 ? (
        <p className="mt-6 text-sm leading-relaxed text-muted">
          No matching questions. Call{" "}
          <a href={site.phoneHref} className="font-semibold text-accent underline">
            {site.phone}
          </a>{" "}
          and we will answer it.
        </p>
      ) : (
        <div className="mt-8 space-y-10">
          {visible.map((section) => (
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
      )}
    </div>
  );
}
