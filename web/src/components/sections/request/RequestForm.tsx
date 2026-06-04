"use client";

import { useState } from "react";
import {
  preferredTimeOptions,
  requestCopy,
  serviceRequestOptions,
} from "@/content/request";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { SectionHeader } from "@/components/ui/SectionHeader";

type FormErrors = Partial<Record<string, string>>;

export function RequestForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(form: FormData): FormErrors {
    const next: FormErrors = {};
    const required = [
      "fullName",
      "phone",
      "email",
      "vehicleYear",
      "vehicleMake",
      "vehicleModel",
      "service",
      "preferredDate",
      "preferredTime",
    ];

    for (const field of required) {
      const value = String(form.get(field) ?? "").trim();
      if (!value) {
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

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="rounded-xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
      <SectionHeader
        title={requestCopy.formTitle}
        subtitle={requestCopy.formSubtitle}
        className="mb-6"
      />

      <p className="rounded-lg border border-accent/20 bg-accent/5 px-4 py-3 text-sm leading-relaxed text-primary">
        {requestCopy.trustNote}
      </p>
      <p className="mt-3 text-xs text-muted">{requestCopy.demoNotice}</p>

      {submitted ? (
        <div
          className="mt-6 rounded-lg border border-primary/15 bg-surface-muted p-5"
          role="status"
        >
          <p className="text-sm font-semibold text-primary">Request received</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {requestCopy.successMessage}
          </p>
          <Button href={site.phoneHref} className="mt-4">
            {site.ctas.callNow}
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-8" noValidate>
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-primary">
              Your contact info
            </legend>
            <FormField
              label="Full name"
              htmlFor="fullName"
              required
              helper={errors.fullName}
            >
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                className={inputClassName}
                aria-invalid={!!errors.fullName}
              />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Phone number"
                htmlFor="phone"
                required
                helper={errors.phone ?? "Best number to reach you for confirmation."}
              >
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className={inputClassName}
                  placeholder="(770) 555-0142"
                  aria-invalid={!!errors.phone}
                />
              </FormField>
              <FormField
                label="Email"
                htmlFor="email"
                required
                helper={errors.email}
              >
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClassName}
                  aria-invalid={!!errors.email}
                />
              </FormField>
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-primary">
              Your vehicle
            </legend>
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                label="Year"
                htmlFor="vehicleYear"
                required
                helper={errors.vehicleYear}
              >
                <input
                  id="vehicleYear"
                  name="vehicleYear"
                  type="text"
                  required
                  inputMode="numeric"
                  className={inputClassName}
                  placeholder="2020"
                  aria-invalid={!!errors.vehicleYear}
                />
              </FormField>
              <FormField
                label="Make"
                htmlFor="vehicleMake"
                required
                helper={errors.vehicleMake}
              >
                <input
                  id="vehicleMake"
                  name="vehicleMake"
                  type="text"
                  required
                  className={inputClassName}
                  placeholder="Honda"
                  aria-invalid={!!errors.vehicleMake}
                />
              </FormField>
              <FormField
                label="Model"
                htmlFor="vehicleModel"
                required
                helper={errors.vehicleModel}
              >
                <input
                  id="vehicleModel"
                  name="vehicleModel"
                  type="text"
                  required
                  className={inputClassName}
                  placeholder="Accord"
                  aria-invalid={!!errors.vehicleModel}
                />
              </FormField>
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-primary">
              Service details
            </legend>
            <FormField
              label="Service needed"
              htmlFor="service"
              required
              helper={errors.service ?? "Choose the closest match — we can adjust when we call."}
            >
              <select
                id="service"
                name="service"
                required
                defaultValue=""
                className={inputClassName}
                aria-invalid={!!errors.service}
              >
                <option value="" disabled>
                  Select a service
                </option>
                {serviceRequestOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Preferred date"
                htmlFor="preferredDate"
                required
                helper={errors.preferredDate}
              >
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  required
                  className={inputClassName}
                  aria-invalid={!!errors.preferredDate}
                />
              </FormField>
              <FormField
                label="Preferred time"
                htmlFor="preferredTime"
                required
                helper={errors.preferredTime}
              >
                <select
                  id="preferredTime"
                  name="preferredTime"
                  required
                  defaultValue=""
                  className={inputClassName}
                  aria-invalid={!!errors.preferredTime}
                >
                  <option value="" disabled>
                    Select a time window
                  </option>
                  {preferredTimeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>
            <FormField
              label="Notes / issue description"
              htmlFor="notes"
              helper="Tire size, warning lights, symptoms, or anything that helps us prepare."
            >
              <textarea
                id="notes"
                name="notes"
                rows={4}
                className={inputClassName}
                placeholder="Example: Front tires wearing on the outside, need rotation and inspection."
              />
            </FormField>
          </fieldset>

          <p className="text-sm text-muted">
            We will contact you to confirm your appointment. Submitting this form
            does not guarantee a time slot until we reach out.
          </p>

          <Button type="submit" className="w-full sm:w-auto">
            {site.ctas.submitDemo}
          </Button>
        </form>
      )}
    </div>
  );
}
