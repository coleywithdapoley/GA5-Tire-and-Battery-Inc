"use client";

import { useState } from "react";
import { partnersCopy } from "@/content/partners";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { formsAreLive } from "@/lib/integrations";
import { submitLeadForm } from "@/lib/submitForm";

type FormErrors = Partial<Record<string, string>>;

export function PartnerApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [liveSubmit, setLiveSubmit] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(form: FormData): FormErrors {
    const next: FormErrors = {};
    for (const field of ["name", "phone", "email", "city", "experience"]) {
      if (!String(form.get(field) ?? "").trim()) {
        next[field] = "This field is required.";
      }
    }
    const email = String(form.get("email") ?? "").trim();
    if (email && !email.includes("@")) {
      next.email = "Enter a valid email address.";
    }
    const phone = String(form.get("phone") ?? "").trim();
    if (phone && phone.replace(/\D/g, "").length < 10) {
      next.phone = "Enter a valid phone number.";
    }
    return next;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    const form = new FormData(event.currentTarget);
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSending(true);
    const result = await submitLeadForm({
      formType: "installer-partner",
      subject: "GA5 installer partner application",
      name: String(form.get("name") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      city: String(form.get("city") ?? "").trim(),
      experience: String(form.get("experience") ?? "").trim(),
      equipment: String(form.get("equipment") ?? "").trim(),
      notes: String(form.get("notes") ?? "").trim(),
      _gotcha: "",
    });
    setSending(false);

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }
    setLiveSubmit(result.mode === "live");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-primary/10 bg-white p-6 shadow-sm">
        <p className="text-base font-semibold text-primary" role="status">
          {liveSubmit ? partnersCopy.successLive : partnersCopy.successDemo}
        </p>
        <p className="mt-3 text-sm text-muted">
          Or call{" "}
          <a href={site.phoneHref} className="font-semibold text-accent underline">
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-xl border border-primary/10 bg-white p-5 shadow-sm sm:p-6"
      noValidate
    >
      {!formsAreLive() ? (
        <p className="rounded-lg bg-surface-muted px-3 py-2 text-xs text-muted">
          {site.forms.demoNote}
        </p>
      ) : null}

      <FormField label="Full name" htmlFor="partner-name" required>
        <input
          id="partner-name"
          name="name"
          required
          className={inputClassName}
          placeholder="Your name"
        />
        {errors.name ? <p className="mt-1 text-xs text-accent">{errors.name}</p> : null}
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Phone" htmlFor="partner-phone" required>
          <input
            id="partner-phone"
            name="phone"
            type="tel"
            required
            className={inputClassName}
            placeholder="(248) 555-1234"
          />
          {errors.phone ? <p className="mt-1 text-xs text-accent">{errors.phone}</p> : null}
        </FormField>
        <FormField label="Email" htmlFor="partner-email" required>
          <input
            id="partner-email"
            name="email"
            type="email"
            required
            className={inputClassName}
            placeholder="you@email.com"
          />
          {errors.email ? <p className="mt-1 text-xs text-accent">{errors.email}</p> : null}
        </FormField>
      </div>

      <FormField label="City / service area" htmlFor="partner-city" required>
        <input
          id="partner-city"
          name="city"
          required
          className={inputClassName}
          placeholder="Inkster, Westland, Livonia…"
        />
        {errors.city ? <p className="mt-1 text-xs text-accent">{errors.city}</p> : null}
      </FormField>

      <FormField
        label="Install experience"
        htmlFor="partner-experience"
        required
        helper="Years of experience and the work you can cover (mount, balance, battery, roadside)."
      >
        <textarea
          id="partner-experience"
          name="experience"
          required
          rows={3}
          className={inputClassName}
          placeholder="Example: 5 years mobile tire install, mount and balance, battery replacement."
        />
        {errors.experience ? (
          <p className="mt-1 text-xs text-accent">{errors.experience}</p>
        ) : null}
      </FormField>

      <FormField
        label="Equipment"
        htmlFor="partner-equipment"
        helper="Optional — truck, changer, balancer, tools."
      >
        <textarea
          id="partner-equipment"
          name="equipment"
          rows={2}
          className={inputClassName}
          placeholder="Mobile truck with changer and balancer"
        />
      </FormField>

      <FormField label="Anything else" htmlFor="partner-notes">
        <textarea
          id="partner-notes"
          name="notes"
          rows={2}
          className={inputClassName}
          placeholder="Availability, insurance, certifications…"
        />
      </FormField>

      {submitError ? (
        <p className="text-sm text-accent" role="alert">
          {submitError}
        </p>
      ) : null}

      <Button type="submit" disabled={sending} className="w-full sm:w-auto">
        {sending ? "Sending…" : "Submit Application"}
      </Button>
    </form>
  );
}
