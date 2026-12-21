"use client";

import { useEffect, useMemo, useState } from "react";
import {
  preferredTimeOptions,
  requestCopy,
  serviceRequestOptions,
} from "@/content/request";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { StripePayButton } from "@/components/ui/StripePayButton";
import { formsAreLive } from "@/lib/integrations";
import { isTireRelatedService } from "@/lib/requestLinks";
import { submitLeadForm } from "@/lib/submitForm";

type FormErrors = Partial<Record<string, string>>;

type RequestFormProps = {
  initialService?: string;
  initialQuantity?: string;
  initialZip?: string;
  initialSource?: string;
};

function todayInputValue() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function isValidService(value: string) {
  return serviceRequestOptions.some((option) => option.value === value);
}

export function RequestForm({
  initialService = "",
  initialQuantity = "",
  initialZip = "",
  initialSource = "",
}: RequestFormProps) {
  const startingService = isValidService(initialService) ? initialService : "";
  const [submitted, setSubmitted] = useState(false);
  const [liveSubmit, setLiveSubmit] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [location, setLocation] = useState("");
  const [service, setService] = useState(startingService);
  const [preferredTime, setPreferredTime] = useState("");
  const [preferredDate, setPreferredDate] = useState(todayInputValue());
  const live = formsAreLive();
  const showTireSize = useMemo(
    () => isTireRelatedService(service),
    [service],
  );
  const asapSelected = preferredTime === "asap";

  useEffect(() => {
    if (asapSelected) {
      setPreferredDate(todayInputValue());
    }
  }, [asapSelected]);

  function validate(form: FormData): FormErrors {
    const next: FormErrors = {};
    const required = [
      "service",
      "vehicleYear",
      "vehicleMake",
      "vehicleModel",
      "location",
      "phone",
      "email",
      "preferredTime",
    ];

    if (!asapSelected) {
      required.push("preferredDate");
    }

    required.push("zip");
    if (service === "mount-balance") {
      required.push("quantity");
    }
    const zip = String(form.get("zip") ?? "").trim();
    if (zip && !/^\d{5}$/.test(zip)) {
      next.zip = "Enter a valid 5-digit ZIP code.";
    }
    const quantity = String(form.get("quantity") ?? "");
    if (service === "mount-balance" && !["1", "2", "3", "4"].includes(quantity)) {
      next.quantity = "Select the number of tires.";
    }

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

    const email = String(form.get("email") ?? "").trim();
    if (email && !email.includes("@")) {
      next.email = "Enter a valid email address.";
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
    if (asapSelected) {
      form.set("preferredDate", todayInputValue());
    }
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      const firstKey = Object.keys(validationErrors)[0];
      const el = firstKey
        ? document.getElementById(firstKey)
        : null;
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus();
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
      quantity: String(form.get("quantity") ?? ""),
      zip: String(form.get("zip") ?? ""),
      source: String(form.get("source") ?? ""),
      location: String(form.get("location") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? "").trim(),
      preferredDate: asapSelected
        ? todayInputValue()
        : String(form.get("preferredDate") ?? ""),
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
    setService("");
    setPreferredTime("");
    setPreferredDate(todayInputValue());
    formEl.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div
      id="request-form"
      className="rounded-xl border border-primary/10 bg-white/95 p-5 shadow-sm sm:p-8"
    >
      <div className="border-b border-primary/10 pb-5">
        <h2 className="font-display text-xl font-extrabold uppercase text-primary sm:text-2xl">
          {requestCopy.formTitle}
        </h2>
        <p className="mt-2 text-sm text-muted">{requestCopy.formSubtitle}</p>
        <p className="mt-4 rounded-lg bg-accent/10 px-4 py-3 text-sm font-medium text-primary">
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
          <p className="mt-3 text-sm font-medium text-primary">
            Best next step: call so we can confirm and roll out.
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <a
              href={site.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 text-sm font-bold text-white hover:bg-accent-dark"
            >
              Call {site.phone}
            </a>
            <a
              href={site.smsHref}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-primary/20 bg-white px-6 text-sm font-bold text-primary hover:bg-surface-muted"
            >
              Text us instead
            </a>
            <div className="border-t border-primary/10 pt-4">
              <p className="mb-2 text-xs text-muted">
                Only if GA5 asked you to pay a deposit or invoice:
              </p>
              <StripePayButton className="w-full" />
            </div>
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
              value={service}
              onChange={(event) => setService(event.target.value)}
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

          {service === "mount-balance" ? (
            <FormField label="Number of tires" htmlFor="quantity" required helper={errors.quantity}>
              <select id="quantity" name="quantity" required defaultValue={initialQuantity} className={inputClassName} aria-invalid={!!errors.quantity}>
                <option value="">Select number of tires</option>
                <option value="1">1 Tire</option>
                <option value="2">2 Tires</option>
                <option value="3">3 Tires</option>
                <option value="4">4 Tires</option>
              </select>
            </FormField>
          ) : null}

          {service === "mount-balance" || service === "batteries" ? (
            <FormField label="Where are you purchasing your products?" htmlFor="source">
              <select id="source" name="source" defaultValue={initialSource} className={inputClassName}>
                <option value="">Select purchase source</option>
                <option value="ga5">Purchased from GA5</option>
                <option value="third-party">Purchased elsewhere</option>
                <option value="undecided">Not purchased yet</option>
              </select>
            </FormField>
          ) : null}

          <FormField label="Service ZIP code" htmlFor="zip" required helper={errors.zip ?? "ZIP code where service is needed."}>
            <input id="zip" name="zip" type="text" required inputMode="numeric" autoComplete="postal-code" maxLength={5} defaultValue={initialZip} className={inputClassName} placeholder="48202" aria-invalid={!!errors.zip} />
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

          {showTireSize ? (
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
          ) : null}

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
            className="text-sm font-bold text-accent hover:underline"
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
              placeholder="(248) 555-1234"
              aria-invalid={!!errors.phone}
            />
          </FormField>

          <FormField
            label="Email"
            htmlFor="email"
            required
            helper={errors.email ?? "We email you when the request is confirmed."}
          >
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={inputClassName}
              placeholder="you@email.com"
              aria-invalid={!!errors.email}
            />
          </FormField>

          <FormField
            label="When do you need help?"
            htmlFor="preferredTime"
            required
            helper={errors.preferredTime}
          >
            <select
              id="preferredTime"
              name="preferredTime"
              required
              value={preferredTime}
              onChange={(event) => setPreferredTime(event.target.value)}
              className={inputClassName}
              aria-invalid={!!errors.preferredTime}
            >
              <option value="" disabled>
                Select timing
              </option>
              {preferredTimeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>

          {asapSelected ? (
            <input type="hidden" name="preferredDate" value={preferredDate} />
          ) : (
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
                min={todayInputValue()}
                value={preferredDate}
                onChange={(event) => setPreferredDate(event.target.value)}
                className={inputClassName}
                aria-invalid={!!errors.preferredDate}
              />
            </FormField>
          )}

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
            Submitting does not lock a time until we call or text you back.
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
