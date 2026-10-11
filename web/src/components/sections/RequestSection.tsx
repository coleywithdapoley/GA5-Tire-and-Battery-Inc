"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function RequestSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <Section id="request">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHeader
            title="Request service"
            subtitle="Call or text for the fastest response. You can also send a quick request below — we will contact you to confirm."
            className="mb-0"
          />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={site.phoneHref}>{site.ctas.callNow}</Button>
            <Button href={site.smsHref} variant="secondary">
              {site.ctas.textShop}
            </Button>
            <Button href="/request" variant="secondary">
              {site.ctas.fullRequestForm} →
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted">
            <Link href="/services" className="font-semibold text-accent hover:underline">
              View services
            </Link>
            {" · "}
            <Link href="/contact" className="font-semibold text-accent hover:underline">
              {site.ctas.contactUs}
            </Link>
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-primary/10 bg-surface-muted p-6 sm:p-8"
          noValidate
        >
          <p className="text-xs font-medium uppercase tracking-wide text-accent">
            Quick request
          </p>
          <p className="mt-1 text-sm text-muted">{site.forms.demoNote}</p>

          {submitted ? (
            <p
              className="mt-6 rounded-lg border border-primary/15 bg-white p-4 text-sm text-primary"
              role="status"
            >
              {site.forms.requestSuccessDemo} Call{" "}
              <a href={site.phoneHref} className="font-semibold text-accent hover:underline">
                {site.phone}
              </a>{" "}
              to confirm.
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              <FormField label="Name" htmlFor="home-name" required>
                <input
                  id="home-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={inputClassName}
                  placeholder="Your name"
                />
              </FormField>
              <FormField label="Phone" htmlFor="home-phone" required>
                <input
                  id="home-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className={inputClassName}
                  placeholder={site.phone}
                />
              </FormField>
              <FormField
                label="What do you need?"
                htmlFor="home-notes"
                helper="Tire install, battery check, rotation, etc."
              >
                <textarea
                  id="home-notes"
                  name="notes"
                  rows={3}
                  className={inputClassName}
                />
              </FormField>
              <Button type="submit" className="w-full sm:w-auto">
                {site.ctas.submitRequest}
              </Button>
            </div>
          )}
        </form>
      </div>
    </Section>
  );
}
