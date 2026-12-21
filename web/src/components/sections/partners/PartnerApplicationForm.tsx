"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { formsAreLive } from "@/lib/integrations";
import { submitLeadForm } from "@/lib/submitForm";

type FormErrors = Partial<Record<string, string>>;

const opportunities = [
  "Employment With GA5",
  "Independent Mobile Installer",
  "Independent Tire Shop Partnership",
  "Automotive Service Business Partnership",
  "Open to Multiple Opportunities",
  "Not Sure — I'd Like More Information",
];

export function PartnerApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [liveSubmit, setLiveSubmit] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] =
    useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const live = formsAreLive();

  const fieldClass = `${inputClassName} focus:border-accent focus:ring-accent/20`;

  function validate(form: FormData): FormErrors {
    const next: FormErrors = {};

    for (const field of [
      "name",
      "phone",
      "email",
      "opportunity",
      "city",
      "state",
    ]) {
      if (!String(form.get(field) ?? "").trim()) {
        next[field] = "This field is required.";
      }
    }

    const email = String(
      form.get("email") ?? ""
    ).trim();

    const phone = String(
      form.get("phone") ?? ""
    ).trim();

    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      next.email = "Enter a valid email address.";
    }

    if (
      phone &&
      phone.replace(/\D/g, "").length < 10
    ) {
      next.phone = "Enter a valid phone number.";
    }

    return next;
  }

  async function onSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (sending) return;

    setSubmitError(null);

    if (!live) {
      setSubmitError(
        "Online applications are currently unavailable. Please contact GA5 directly."
      );
      return;
    }

    const form = new FormData(event.currentTarget);
    const nextErrors = validate(form);

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSending(true);

    const get = (field: string) =>
      String(form.get(field) ?? "").trim();

    const notes = [
      `Opportunity of interest: ${get("opportunity")}`,
      `Business name: ${get("businessName") || "Not provided"}`,
      `Location: ${get("city")}, ${get("state")}`,
      "",
      `Additional information: ${get("notes") || "Not provided"}`,
    ].join("\n");

    try {
      const result = await submitLeadForm({
        formType: "installer-partner",
        subject: "GA5 installer opportunity application",
        name: get("name"),
        phone: get("phone"),
        email: get("email"),
        city: `${get("city")}, ${get("state")}`,
        experience:
          get("experience") || "Not provided",
        equipment: "",
        notes,
        _gotcha: "",
      });

      if (!result.ok) {
        setSubmitError(result.error);
        return;
      }

      setLiveSubmit(result.mode === "live");
      setSubmitted(true);

    } catch {
      setSubmitError(
        "Your application could not be submitted. Please try again or contact GA5 directly."
      );
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-primary/10 bg-white p-6 text-center shadow-lg sm:p-10"
      >

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent text-3xl font-extrabold text-white">
          {liveSubmit ? "✓" : "!"}
        </div>

        <h3 className="mt-5 font-display text-2xl font-extrabold uppercase text-primary">
          {liveSubmit
            ? "Thank You for Your Interest"
            : "Application Not Delivered"}
        </h3>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
          {liveSubmit
            ? "GA5 has received your information. Our team will review your inquiry and may contact you regarding current or future opportunities."
            : "Your information was not delivered. Please contact GA5 directly for assistance."}
        </p>

        <a
          href={site.phoneHref}
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-extrabold text-white hover:brightness-90"
        >
          Call {site.phone}
        </a>

      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-lg">

      {/* APPLICATION HEADER */}

      <div
        style={{ backgroundColor: "#0B1F3A" }}
        className="border-b-4 border-accent px-5 py-6 sm:px-8"
      >

        <h3 className="font-display text-xl font-extrabold uppercase text-white">
          Explore Opportunities With GA5
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-white/90">
          Interested in employment or an independent
          business partnership? Tell us a little
          about yourself.
        </p>

      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-5 p-5 sm:p-8"
        noValidate
      >

        {!live && (
          <div
            role="status"
            className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          >
            Online applications are currently unavailable.
            Please contact GA5 directly to express your
            interest.
          </div>
        )}

        {/* OPPORTUNITY TYPE */}

        <FormField
          label="What Opportunity Interests You?"
          htmlFor="partner-opportunity"
          required
          helper={errors.opportunity}
        >

          <select
            id="partner-opportunity"
            name="opportunity"
            required
            defaultValue=""
            className={`${fieldClass} bg-white`}
            aria-invalid={!!errors.opportunity}
          >

            <option value="">
              Select an opportunity
            </option>

            {opportunities.map((opportunity) => (
              <option
                key={opportunity}
                value={opportunity}
              >
                {opportunity}
              </option>
            ))}

          </select>

        </FormField>

        {/* CONTACT INFORMATION */}

        <FormField
          label="Full Name"
          htmlFor="partner-name"
          required
          helper={errors.name}
        >

          <input
            id="partner-name"
            name="name"
            required
            autoComplete="name"
            className={fieldClass}
            placeholder="First and last name"
            aria-invalid={!!errors.name}
          />

        </FormField>

        <div className="grid gap-5 sm:grid-cols-2">

          <FormField
            label="Phone Number"
            htmlFor="partner-phone"
            required
            helper={errors.phone}
          >

            <input
              id="partner-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              className={fieldClass}
              placeholder="(555) 123-4567"
              aria-invalid={!!errors.phone}
            />

          </FormField>

          <FormField
            label="Email Address"
            htmlFor="partner-email"
            required
            helper={errors.email}
          >

            <input
              id="partner-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={fieldClass}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
            />

          </FormField>

        </div>

        {/* LOCATION */}

        <div className="grid gap-5 sm:grid-cols-2">

          <FormField
            label="City"
            htmlFor="partner-city"
            required
            helper={errors.city}
          >

            <input
              id="partner-city"
              name="city"
              required
              autoComplete="address-level2"
              className={fieldClass}
              placeholder="Your city"
              aria-invalid={!!errors.city}
            />

          </FormField>

          <FormField
            label="State"
            htmlFor="partner-state"
            required
            helper={errors.state}
          >

            <input
              id="partner-state"
              name="state"
              required
              autoComplete="address-level1"
              className={fieldClass}
              placeholder="Your state"
              aria-invalid={!!errors.state}
            />

          </FormField>

        </div>

        {/* OPTIONAL BUSINESS INFORMATION */}

        <FormField
          label="Business Name (Optional)"
          htmlFor="partner-business"
          helper="Complete this only if you operate an independent business."
        >

          <input
            id="partner-business"
            name="businessName"
            autoComplete="organization"
            className={fieldClass}
            placeholder="Your business name, if applicable"
          />

        </FormField>

        {/* EXPERIENCE */}

        <FormField
          label="Relevant Experience (Optional)"
          htmlFor="partner-experience"
          helper="Tell us about your automotive experience, skills, training or interest in entering the industry."
        >

          <textarea
            id="partner-experience"
            name="experience"
            rows={4}
            className={fieldClass}
            placeholder="Tell us a little about your background..."
          />

        </FormField>

        {/* ADDITIONAL INFORMATION */}

        <FormField
          label="Additional Information (Optional)"
          htmlFor="partner-notes"
        >

          <textarea
            id="partner-notes"
            name="notes"
            rows={3}
            className={fieldClass}
            placeholder="Availability, equipment, certifications or anything else you would like us to know..."
          />

        </FormField>

        {/* APPLICATION NOTICE */}

        <p className="rounded-lg border-l-4 border-accent bg-slate-50 px-4 py-3 text-xs leading-relaxed text-muted sm:text-sm">
          Submitting this form expresses your interest in
          current or future opportunities. Additional
          information may be requested during the review
          process. Submission does not guarantee employment
          or partnership approval.
        </p>

        {submitError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800"
          >
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={sending || !live}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-8 py-4 text-sm font-extrabold uppercase tracking-wide text-white transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? "Submitting..." : "Submit Your Interest"}
        </button>

      </form>

    </div>
  );
}
