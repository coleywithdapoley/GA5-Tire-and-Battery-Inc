"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { preferredTimeOptions, serviceRequestOptions } from "@/content/request";
import {
  mobileServiceFeeAmount,
  mountBalanceTiers,
  pricingItems,
} from "@/content/pricing";
import { site } from "@/content/site";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { formsAreLive } from "@/lib/integrations";
import { isTireRelatedService } from "@/lib/requestLinks";
import { submitLeadForm } from "@/lib/submitForm";
import { checkZipAvailability } from "@/lib/zipAvailability";

type RequestFormProps = {
  initialService?: string;
  initialQuantity?: string;
  initialZip?: string;
  initialSource?: string;
};

type RequestDetails = {
  service: string;
  quantity: string;
  source: string;
  batteryService: string;
  zip: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  tireSize: string;
  location: string;
  preferredDate: string;
  preferredTime: string;
  customerName: string;
  phone: string;
  email: string;
  notes: string;
};

type Field = keyof RequestDetails;
type FormErrors = Partial<Record<Field, string>>;

const steps = ["Service", "Vehicle", "Schedule", "Contact & Review"];
const descriptions = [
  "Choose the service you need and tell us where your vehicle is located.",
  "Provide your vehicle details so we can prepare for your service.",
  "Tell us when and where you would like us to meet you.",
  "Review your request and tell us how to reach you.",
];

const stepFields: Field[][] = [
  ["service", "quantity", "source", "batteryService", "zip"],
  ["vehicleYear", "vehicleMake", "vehicleModel", "tireSize"],
  ["location", "preferredTime", "preferredDate"],
  ["customerName", "phone", "email", "notes"],
];

const coverageMessages = {
  "in-box": "Your ZIP code is within our standard service area.",
  nearby: "Nearby service area. Additional travel charges may apply.",
  "address-review": "We need to review your exact address before confirming service.",
  "po-box": "Please enter the ZIP code of your physical service location, not a P.O. Box.",
  outside: "Outside our standard service area. You may request an availability review.",
  invalid: "Enter a valid five-digit ZIP code.",
};

function todayInputValue() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

export function RequestForm({
  initialService = "",
  initialQuantity = "",
  initialZip = "",
  initialSource = "",
}: RequestFormProps) {
  const [details, setDetails] = useState<RequestDetails>({
    service: serviceRequestOptions.some((option) => option.value === initialService)
      ? initialService
      : "",
    quantity: ["1", "2", "3", "4"].includes(initialQuantity) ? initialQuantity : "",
    source: ["ga5", "third-party", "undecided"].includes(initialSource) ? initialSource : "",
    batteryService: initialService === "batteries" && initialSource ? "battery-replace" : "",
    zip: /^\d{5}$/.test(initialZip) ? initialZip : "",
    vehicleYear: "",
    vehicleMake: "",
    vehicleModel: "",
    tireSize: "",
    location: "",
    preferredDate: todayInputValue(),
    preferredTime: "",
    customerName: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const sendingRef = useRef(false);
  const [submitted, setSubmitted] = useState(false);
  const [liveSubmit, setLiveSubmit] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const formTop = useRef<HTMLDivElement>(null);
  const live = formsAreLive();

  const isMount = details.service === "mount-balance";
  const isBattery = details.service === "batteries";
  const isBatteryInstall = isBattery && details.batteryService === "battery-replace";
  const showSource = isMount || isBatteryInstall;
  const showTireSize = isTireRelatedService(details.service);
  const asap = details.preferredTime === "asap";
  const zipResult = checkZipAvailability(details.zip);

  const serviceLabel = serviceRequestOptions.find(
    (option) => option.value === details.service,
  )?.label ?? "Not selected";

  const tier = mountBalanceTiers.find(
    (item) => item.quantity === Number(details.quantity),
  );
  const item = pricingItems.find((entry) =>
    isBattery
      ? entry.id === details.batteryService
      : entry.requestServiceId === details.service,
  );
  const batteryPromo = isBatteryInstall && details.source === "ga5";
  // Unpriced or ambiguous services must receive a quote, not a fabricated total.
  const labor = isMount
    ? tier?.installation
    : batteryPromo
      ? 0
      : item?.labor;
  const estimate = labor === undefined ? undefined : labor + mobileServiceFeeAmount;
  const priceSuffix = isBatteryInstall && !batteryPromo ? "+" : "";
  const needsTravelReview =
    details.zip.length === 5 && zipResult.coverage !== "in-box";

  function update(field: Field, value: string) {
    setDetails((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setSubmitError("");
  }

  function chooseService(value: string) {
    setDetails((previous) => ({
      ...previous,
      service: value,
      quantity: value === "mount-balance" && previous.service === value ? previous.quantity : "",
      source: previous.service === value ? previous.source : "",
      batteryService: previous.service === value ? previous.batteryService : "",
    }));
    setErrors({});
    setSubmitError("");
  }

  function goToStep(next: number) {
    setStep(next);
    window.requestAnimationFrame(() =>
      formTop.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    const required: Field[] = [
      "service", "zip", "vehicleYear", "vehicleMake", "vehicleModel",
      "location", "preferredTime", "customerName", "phone", "email",
    ];
    if (isMount) required.push("quantity");
    if (isBattery) required.push("batteryService");
    if (showSource) required.push("source");
    if (!asap) required.push("preferredDate");
    required.forEach((field) => {
      if (!details[field].trim()) next[field] = "This field is required.";
    });

    if (!serviceRequestOptions.some((option) => option.value === details.service)) {
      next.service = "Select a service.";
    }
    if (isMount && !["1", "2", "3", "4"].includes(details.quantity)) {
      next.quantity = "Select the number of tires.";
    }
    if (isBattery && !["battery-replace", "battery-test", "other"].includes(details.batteryService)) {
      next.batteryService = "Select the battery service you need.";
    }
    if (details.zip && (!/^\d{5}$/.test(details.zip) || zipResult.coverage === "invalid")) {
      next.zip = "Enter a valid five-digit ZIP code.";
    } else if (zipResult.coverage === "po-box") {
      next.zip = coverageMessages["po-box"];
    }
    if (details.phone && details.phone.replace(/\D/g, "").length < 10) {
      next.phone = "Enter a valid phone number.";
    }
    if (details.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!asap && details.preferredDate && details.preferredDate < todayInputValue()) {
      next.preferredDate = "Choose today or a future date.";
    }
    return next;
  }

  function continueRequest() {
    const allErrors = validate();
    const currentErrors: FormErrors = {};
    stepFields[step].forEach((field) => {
      if (allErrors[field]) currentErrors[field] = allErrors[field];
    });
    setErrors(currentErrors);
    if (Object.keys(currentErrors).length === 0) goToStep(step + 1);
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setErrors((previous) => ({ ...previous, location: "Location is not available. Please enter your address." }));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => update("location",
        `Near ${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)} (please add your street address if possible)`,
      ),
      () => setErrors((previous) => ({ ...previous, location: "Could not get location. Please enter your address or cross streets." })),
      { enableHighAccuracy: false, timeout: 8000 },
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    if (step !== steps.length - 1) {
      continueRequest();
      return;
    }
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      const firstStep = stepFields.findIndex((fields) =>
        fields.some((field) => validationErrors[field]),
      );
      if (firstStep >= 0) goToStep(firstStep);
      return;
    }
    setErrors({});
    setSubmitError("");
    sendingRef.current = true;
    setSending(true);
    const fields: Record<string, string> = {
      _subject: "GA5 service request",
      formType: "service-request",
      ...details,
      customerName: details.customerName.trim(),
      email: details.email.trim(),
      quantity: isMount ? details.quantity : "",
      source: showSource ? details.source : "",
      batteryService: isBattery ? details.batteryService : "",
      tireSize: showTireSize ? details.tireSize : "",
      preferredDate: asap ? todayInputValue() : details.preferredDate,
      estimatedServiceTotal: estimate === undefined ? "Quote required" : `$${estimate}${priceSuffix}`,
      zipCoverage: zipResult.coverage,
    };
    try {
      const result = await submitLeadForm(fields);
      if (!result.ok) {
        setSubmitError(result.error);
        return;
      }
      setLiveSubmit(result.mode === "live");
      setSubmitted(true);
      formTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setSubmitError("We could not complete your request. Please try again or call GA5.");
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  function textField(
    field: Field,
    label: string,
    placeholder: string,
    options: { type?: string; required?: boolean; autoComplete?: string; inputMode?: "numeric" | "tel" | "email" } = {},
  ) {
    return (
      <FormField label={label} htmlFor={field} required={options.required !== false} helper={errors[field]}>
        <input
          id={field}
          name={field}
          type={options.type ?? "text"}
          required={options.required !== false}
          autoComplete={options.autoComplete}
          inputMode={options.inputMode}
          placeholder={placeholder}
          value={details[field]}
          onChange={(event) => update(field, event.target.value)}
          className={inputClassName}
          aria-invalid={!!errors[field]}
        />
      </FormField>
    );
  }

  return (
    <div ref={formTop} id="request-form" className="scroll-mt-28 overflow-hidden rounded-2xl border border-primary/10 border-t-4 border-t-accent bg-white shadow-sm">
      <header className="border-b border-accent/20 bg-primary p-5 text-white sm:p-7">
        <h2 className="font-display text-2xl font-extrabold uppercase text-white">Schedule Your Service</h2>
        <div className="mt-3 h-1 w-16 rounded-full bg-accent" />
        <p className="mt-3 text-sm text-white/90">No payment is required to submit your request.</p>
        {!live && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{site.forms.demoNote}</p>}
      </header>

      {submitted ? (
        <div className="p-5 sm:p-8" role="status">
          <div className="rounded-xl border border-primary/15 bg-surface-muted p-6">
            <h3 className="font-display text-2xl font-extrabold text-primary">
              {liveSubmit ? "Request received" : "Demo request completed"}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {liveSubmit ? site.forms.requestSuccessLive : site.forms.requestSuccessDemo}
            </p>
            <p className="mt-3 text-sm font-semibold text-primary">Your appointment is not confirmed until GA5 contacts you.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="rounded-lg bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-dark">Call {site.phone}</a>
              <a href={site.smsHref} className="rounded-lg border border-primary/20 px-5 py-3 text-sm font-bold text-primary">Text GA5</a>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-5 sm:p-8" noValidate>
          <ol aria-label="Booking progress" className="mb-8 grid grid-cols-4 gap-2">
            {steps.map((label, index) => (
              <li key={label} aria-current={index === step ? "step" : undefined} className="min-w-0 text-center">
                <div className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${index === step ? "bg-accent text-white ring-4 ring-accent/15" : index < step ? "bg-primary text-white" : "bg-surface-muted text-primary"}`}>
                  {index < step ? "✓" : index + 1}
                </div>
                <p className="mt-2 break-words text-[11px] font-semibold text-primary sm:text-xs">{label}</p>
              </li>
            ))}
          </ol>
          <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-surface-muted">
            <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
          </div>
          <div className="mb-6">
            <h3 className="font-display text-xl font-extrabold text-accent">{steps[step]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{descriptions[step]}</p>
          </div>

          {step === 0 && (
            <div className="space-y-5">
              <fieldset>
                <legend className="mb-3 text-sm font-bold text-primary">Select your service</legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {serviceRequestOptions.map((option) => (
                    <button type="button" key={option.value}
                      aria-pressed={details.service === option.value}
                      onClick={() => chooseService(option.value)}
                      className={`min-h-14 rounded-xl border p-3 text-left text-sm font-bold transition-colors ${details.service === option.value ? "border-accent bg-accent text-white" : "border-primary/15 bg-white text-primary hover:border-accent/50 hover:bg-accent/5"}`}>
                      {option.label}
                    </button>
                  ))}
                </div>
                {errors.service && <p role="alert" className="mt-2 text-sm text-accent">{errors.service}</p>}
              </fieldset>

              {isMount && (
                <FormField label="Number of tires" htmlFor="quantity" required helper={errors.quantity}>
                  <select id="quantity" value={details.quantity} onChange={(event) => update("quantity", event.target.value)} className={inputClassName} required aria-invalid={!!errors.quantity}>
                    <option value="">Select quantity</option>
                    {mountBalanceTiers.map((entry) => <option key={entry.id} value={entry.quantity}>{entry.classLabel} — starting at ${entry.total} total</option>)}
                  </select>
                </FormField>
              )}

              {isBattery && (
                <FormField label="Battery service" htmlFor="batteryService" required helper={errors.batteryService}>
                  <select id="batteryService" className={inputClassName} value={details.batteryService} onChange={(event) => update("batteryService", event.target.value)} required aria-invalid={!!errors.batteryService}>
                    <option value="">Select battery service</option>
                    <option value="battery-replace">Battery installation / replacement</option>
                    <option value="battery-test">Battery testing</option>
                    <option value="other">Other battery issue / not sure</option>
                  </select>
                </FormField>
              )}

              {showSource && (
                <FormField label={isMount ? "Where are you purchasing your tires?" : "Where are you purchasing your battery?"} htmlFor="source" required helper={errors.source}>
                  <select id="source" value={details.source} onChange={(event) => update("source", event.target.value)} className={inputClassName} required aria-invalid={!!errors.source}>
                    <option value="">Select purchase source</option>
                    <option value="ga5">Purchasing from GA5</option>
                    <option value="third-party">Purchased elsewhere</option>
                    <option value="undecided">Not purchased yet / undecided</option>
                  </select>
                </FormField>
              )}

              <FormField label="Service ZIP code" htmlFor="zip" required helper={errors.zip ?? "Enter the ZIP code where your vehicle is located."}>
                <input id="zip" type="text" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={details.zip}
                  onChange={(event) => update("zip", event.target.value.replace(/\D/g, "").slice(0, 5))}
                  placeholder="48202" required className={inputClassName} aria-invalid={!!errors.zip} />
              </FormField>
              {details.zip.length === 5 && (
                <div role="status" className={`rounded-xl border p-4 text-sm ${zipResult.coverage === "in-box" ? "border-green-200 bg-green-50 text-green-900" : "border-amber-200 bg-amber-50 text-amber-900"}`}>
                  {zipResult.city && <p className="mb-1 font-bold">{zipResult.city}</p>}
                  {coverageMessages[zipResult.coverage]}
                </div>
              )}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                {textField("vehicleYear", "Vehicle year", "2018", { inputMode: "numeric" })}
                {textField("vehicleMake", "Make", "Ford")}
                {textField("vehicleModel", "Model", "Escape")}
              </div>
              {showTireSize && textField("tireSize", "Tire size (optional)", "225/65R17", { required: false })}
              {showTireSize && <p className="text-sm text-muted">You can usually find your tire size on the sidewall of your tire or on the driver's door sticker.</p>}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              {textField("location", "Physical service address", "Street address, city or cross streets", { autoComplete: "street-address" })}
              <button type="button" onClick={useMyLocation} className="text-sm font-bold text-accent hover:underline">Use my current location</button>
              <FormField label="When do you need service?" htmlFor="preferredTime" required helper={errors.preferredTime}>
                <select id="preferredTime" value={details.preferredTime} onChange={(event) => update("preferredTime", event.target.value)} className={inputClassName} required aria-invalid={!!errors.preferredTime}>
                  <option value="">Select appointment preference</option>
                  {preferredTimeOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </FormField>
              {!asap && (
                <FormField label="Preferred date" htmlFor="preferredDate" required helper={errors.preferredDate}>
                  <input id="preferredDate" type="date" min={todayInputValue()} value={details.preferredDate} onChange={(event) => update("preferredDate", event.target.value)} className={inputClassName} required aria-invalid={!!errors.preferredDate} />
                </FormField>
              )}
              <p className="rounded-lg bg-surface-muted p-4 text-sm text-muted">Your preferred time is a request, not a confirmed appointment. Same-day service depends on availability.</p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              {textField("customerName", "Full name", "First and last name", { autoComplete: "name" })}
              <div className="grid gap-4 sm:grid-cols-2">
                {textField("phone", "Phone number", "(248) 555-1234", { type: "tel", autoComplete: "tel" })}
                {textField("email", "Email address", "you@email.com", { type: "email", autoComplete: "email" })}
              </div>
              <FormField label="Additional details (optional)" htmlFor="notes" helper="Parking instructions, vehicle concerns or other helpful information.">
                <textarea id="notes" rows={3} value={details.notes} onChange={(event) => update("notes", event.target.value)} className={inputClassName} placeholder="Share any details that may help our technician." />
              </FormField>
              <div className="rounded-xl border border-primary/10 border-l-4 border-l-accent bg-surface-muted p-5 text-sm">
                <h4 className="mb-4 font-bold text-primary">Review your request</h4>
                <dl className="space-y-3 text-primary">
                  <div><dt className="text-muted">Service</dt><dd className="font-semibold">{serviceLabel}{isMount ? ` — ${details.quantity} tire(s)` : ""}{isBattery ? ` — ${details.batteryService === "battery-test" ? "Testing" : details.batteryService === "battery-replace" ? "Installation" : "Other issue"}` : ""}</dd></div>
                  {showSource && <div><dt className="text-muted">Purchase source</dt><dd className="font-semibold">{details.source === "ga5" ? "GA5" : details.source === "third-party" ? "Other retailer" : "Undecided"}</dd></div>}
                  <div><dt className="text-muted">Vehicle</dt><dd className="font-semibold">{details.vehicleYear} {details.vehicleMake} {details.vehicleModel}{showTireSize && details.tireSize ? ` · ${details.tireSize}` : ""}</dd></div>
                  <div><dt className="text-muted">Service location</dt><dd className="font-semibold break-words">{details.location} · {details.zip}</dd></div>
                  <div><dt className="text-muted">Preferred appointment</dt><dd className="font-semibold">{asap ? "As soon as available" : `${details.preferredDate} · ${preferredTimeOptions.find((option) => option.value === details.preferredTime)?.label ?? details.preferredTime}`}</dd></div>
                </dl>
              </div>
              <p className="text-sm text-muted">By submitting, you are requesting that GA5 contact you to review your service needs and confirm pricing and availability.</p>
            </div>
          )}

          <div className="mt-7 rounded-xl border border-accent/20 border-t-4 border-t-accent bg-accent/5 p-5" aria-live="polite">
            <h4 className="font-display text-lg font-extrabold text-primary">Your Service Estimate</h4>
            <p className="mt-1 text-sm text-muted">{serviceLabel}</p>
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <span className="text-muted">Service labor</span><span className="font-semibold text-primary">{labor === undefined ? "Quote required" : batteryPromo ? "FREE*" : `$${labor}${priceSuffix}`}</span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-sm">
              <span className="text-muted">Mobile service fee</span><span className="font-semibold text-primary">${mobileServiceFeeAmount}</span>
            </div>
            <div className="mt-4 border-t border-primary/10 pt-4">
              <p className="text-sm font-semibold text-muted">Estimated starting total</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-accent">{estimate === undefined ? "Custom quote" : `$${estimate}${priceSuffix || (needsTravelReview ? "+" : "")}`}</p>
            </div>
            {batteryPromo && <p className="mt-3 text-sm font-semibold text-primary">*Free standard installation with a qualifying GA5 battery purchase.</p>}
            <p className="mt-3 text-sm font-bold text-primary">{isMount ? "Tires sold separately." : isBattery ? "Battery sold separately." : "Products, fuel and replacement parts sold separately."}</p>
            {!isMount && item && !isBattery && <p className="mt-2 text-xs text-muted">{item.priceDetail}. Estimate is for one standard service.</p>}
            {needsTravelReview && <p className="mt-2 text-sm font-semibold text-primary">Availability and additional travel charges must be confirmed.</p>}
            <p className="mt-2 text-xs leading-relaxed text-muted">Starting estimate only. Taxes, specialty services, products and additional travel charges are not included. Final pricing is confirmed by GA5.</p>
            <Link href="/pricing" className="mt-3 inline-block text-sm font-bold text-accent hover:underline">View complete service pricing</Link>
          </div>

          {submitError && <p className="mt-5 rounded-lg bg-accent/10 p-4 text-sm font-semibold text-accent" role="alert">{submitError}</p>}

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
            {step > 0 && <button type="button" disabled={sending} onClick={() => { setErrors({}); goToStep(step - 1); }} className="min-h-12 rounded-lg border border-primary/20 px-5 py-3 text-sm font-bold text-primary hover:bg-surface-muted">Back</button>}
            {step < steps.length - 1 ? (
              <button type="button" onClick={continueRequest} className="min-h-12 flex-1 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-dark">Continue to {steps[step + 1]}</button>
            ) : (
              <button type="submit" className="min-h-12 flex-1 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60" disabled={sending}>{sending ? "Sending…" : site.ctas.submitRequest}</button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
