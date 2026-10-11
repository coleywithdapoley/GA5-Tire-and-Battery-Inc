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
import { PayPalButton } from "@/components/ui/PayPalButton";
import { formsAreLive } from "@/lib/integrations";
import { submitLeadForm } from "@/lib/submitForm";

type FormErrors = Partial<Record<string, string>>;

export function RequestForm() {
  const [submitted, setSubmitted] = useState(false);
  const [liveSubmit, setLiveSubmit] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [location, setLocation] = useState("");
  const live = formsAreLive();

  function validate(form: FormData): FormErrors {
    const next: FormErrors = {};
    const required = [
      "service",
      "vehicleYear",
      "vehicleMake",
      "vehicleModel",
      "location",
      "phone",
      "preferredDate",
      "preferredTime",
    ];

    for (const field of required) {
      const value = String(form.get(field) ?? "").trim();
      if (!value) {
        next[field] = "This field is required.";
      }
    }

    const phone = String(form.get("phone") ?? "").trim();
    if (phone && phone.replace(/\D/g, "").length < 10) {
      next.phone = "Enter a valid phone number.";
    }

    return next;
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setErrors((prev) => ({
        ...prev,
        location: "Location is not available on this device. Type your address.",
      }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const value = `Near ${latitude.toFixed(4)}, ${longitude.toFixed(4)} (update with street if you can)`;
        setLocation(value);
        setErrors((prev) => {
          const next = { ...prev };
          delete next.location;
          return next;
        });
      },
      () => {
        setErrors((prev) => ({
          ...prev,
          location: "Could not get location. Type your address or cross streets.",
        }));
      },
      { enableHighAccuracy: false, timeout: 8000 },
    );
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

    const fields: Record<string, string> = {
      _subject: "GA5 service request",
      formType: "service-request",
      service: String(form.get("service") ?? ""),
      vehicleYear: String(form.get("vehicleYear") ?? ""),
      vehicleMake: String(form.get("vehicleMake") ?? ""),
      vehicleModel: String(form.get("vehicleModel") ?? ""),
      tireSize: String(form.get("tireSize") ?? ""),
      location: String(form.get("location") ?? ""),
      phone: String(form.get("phone") ?? ""),
      preferredDate: String(form.get("preferredDate") ?? ""),
      preferredTime: String(form.get("preferredTime") ?? ""),
      notes: String(form.get("notes") ?? ""),
    };

    const result = await submitLeadForm(fields);
    setSending(false);

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }

    setLiveSubmit(result.mode === "live");
    setSubmitted(true);
    setLocation("");
    formEl.reset();
  }

  return (
    <div className="rounded-xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="border-b border-primary/10 pb-6">
        <h2 className="text-xl font-bold text-primary sm:text-2xl">
          {requestCopy.formTitle}
        </h2>
        <p className="mt-2 text-sm text-muted">{requestCopy.formSubtitle}</p>
        <p className="mt-4 rounded-lg bg-accent/5 px-4 py-3 text-sm font-medium text-primary">
          {requestCopy.trustNote}{" "}
          <a href={site.phoneHref} className="font-bold text-accent hover:underline">
            {site.phone}
          </a>
        </p>
        <p className="mt-2 text-xs text-muted">
          {live ? site.forms.liveNote : site.forms.demoNote}
        </p>
      </div>

      {submitted ? (
        <div
          className="mt-6 rounded-lg border border-primary/15 bg-surface-muted p-5"
          role="status"
        >
          <p className="text-base font-semibold text-primary">Request received</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {liveSubmit
              ? site.forms.requestSuccessLive
              : site.forms.requestSuccessDemo}
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={site.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-white hover:bg-accent-dark"
            >
              Call {site.phone}
            </a>
            <PayPalButton className="sm:min-w-[12rem]" />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <FormField
            label="Service needed"
            htmlFor="service"
            required
            helper={errors.service}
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

          <div className="grid gap-4 sm:grid-cols-3">
            <FormField
              label="Vehicle year"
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
                placeholder="2018"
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
                placeholder="Ford"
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
                placeholder="Escape"
                aria-invalid={!!errors.vehicleModel}
              />
            </FormField>
          </div>

          <FormField
            label="Tire size"
            htmlFor="tireSize"
            helper="Optional — check the sidewall or door sticker if you know it."
          >
            <input
              id="tireSize"
              name="tireSize"
              type="text"
              className={inputClassName}
              placeholder="e.g. 225/65R17"
            />
          </FormField>

          <FormField
            label="Your location"
            htmlFor="location"
            required
            helper={
              errors.location ??
              "Address, parking lot, or cross streets where we should meet you."
            }
          >
            <input
              id="location"
              name="location"
              type="text"
              required
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className={inputClassName}
              placeholder="Street, city, or landmark"
              aria-invalid={!!errors.location}
            />
          </FormField>
          <button
            type="button"
            onClick={useMyLocation}
            className="text-sm font-semibold text-accent hover:underline"
          >
            Use my location
          </button>

          <FormField
            label="Phone number"
            htmlFor="phone"
            required
            helper={errors.phone ?? "We call or text to confirm."}
          >
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              className={inputClassName}
              placeholder={site.phone}
              aria-invalid={!!errors.phone}
            />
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
                  Select a time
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
            label="Additional details"
            htmlFor="notes"
            helper="Optional — what happened, spare tire status, parking notes, etc."
          >
            <textarea
              id="notes"
              name="notes"
              rows={3}
              className={inputClassName}
              placeholder="Example: Flat on I-94 near exit, spare is in the trunk."
            />
          </FormField>

          <p className="text-sm text-muted">
            We will contact you to confirm. Submitting does not lock in a time
            until we reach out.
          </p>

          {submitError ? (
            <p className="text-sm font-medium text-accent" role="alert">
              {submitError}
            </p>
          ) : null}

          <Button type="submit" className="w-full" disabled={sending}>
            {sending ? "Sending…" : site.ctas.submitRequest}
          </Button>
        </form>
      )}
    </div>
  );
}
