"use client";

import { useState } from "react";
import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formsAreLive } from "@/lib/integrations";
import { submitLeadForm } from "@/lib/submitForm";

type FormErrors = Partial<Record<string, string>>;

export function ContactMessageForm() {
  const [submitted, setSubmitted] = useState(false);
  const [liveSubmit, setLiveSubmit] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const live = formsAreLive();

  function validate(form: FormData): FormErrors {
    const next: FormErrors = {};
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!name) next.name = "Please enter your name.";
    if (!phone) next.phone = "Please enter a phone number.";
    else if (phone.replace(/\D/g, "").length < 10) {
      next.phone = "Enter a valid phone number.";
    }
    if (!email) next.email = "Please enter your email.";
    else if (!email.includes("@")) next.email = "Enter a valid email address.";
    if (!message) next.message = "Please enter a message.";

    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSending(true);

    const result = await submitLeadForm({
      _subject: "GA5 website message",
      formType: "contact-message",
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
    });

    setSending(false);

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }

    setLiveSubmit(result.mode === "live");
    setSubmitted(true);
    formEl.reset();
  }

  return (
    <Section muted>
      <div className="mx-auto max-w-2xl">
        <SectionHeader
          title={contactCopy.formTitle}
          subtitle={contactCopy.formSubtitle}
          align="center"
          className="mx-auto mb-8"
        />

        <div className="rounded-xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs text-muted">
            {live ? site.forms.liveNote : site.forms.demoNote}
          </p>

          {submitted ? (
            <div
              className="mt-6 rounded-lg border border-primary/15 bg-surface-muted p-5"
              role="status"
            >
              <p className="text-sm leading-relaxed text-primary">
                {liveSubmit
                  ? site.forms.messageSuccessLive
                  : site.forms.messageSuccessDemo}
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={site.phoneHref}
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-white hover:bg-accent-dark"
                >
                  Call {site.phone}
                </a>
                <a
                  href="/request"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary/20 bg-white px-6 text-sm font-semibold text-primary hover:bg-surface-muted"
                >
                  {site.ctas.requestService}
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <FormField
                label="Name"
                htmlFor="contact-name"
                required
                helper={errors.name}
              >
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={inputClassName}
                  aria-invalid={!!errors.name}
                />
              </FormField>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  label="Phone"
                  htmlFor="contact-phone"
                  required
                  helper={errors.phone}
                >
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className={inputClassName}
                    aria-invalid={!!errors.phone}
                  />
                </FormField>
                <FormField
                  label="Email"
                  htmlFor="contact-email"
                  required
                  helper={errors.email}
                >
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={inputClassName}
                    aria-invalid={!!errors.email}
                  />
                </FormField>
              </div>
              <FormField
                label="Message"
                htmlFor="contact-message"
                required
                helper={
                  errors.message ??
                  "Coverage, pricing, or anything we should know."
                }
              >
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  className={inputClassName}
                  aria-invalid={!!errors.message}
                />
              </FormField>
              {submitError ? (
                <p className="text-sm font-medium text-accent" role="alert">
                  {submitError}
                </p>
              ) : null}
              <Button type="submit" className="w-full sm:w-auto" disabled={sending}>
                {sending ? "Sending…" : site.ctas.sendMessage}
              </Button>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
