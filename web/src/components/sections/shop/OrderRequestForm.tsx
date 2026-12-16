"use client";

import { useEffect, useMemo, useState } from "react";
import {
  availabilityNote,
  batteryQuantityOptions,
  customProductId,
  filterProducts,
  productsFor,
  shopCopy,
  tireQuantityOptions,
  type ShopKind,
} from "@/content/catalog";
import { preferredTimeOptions } from "@/content/request";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { StripePayButton } from "@/components/ui/StripePayButton";
import { formsAreLive } from "@/lib/integrations";
import { submitLeadForm } from "@/lib/submitForm";
import { cn } from "@/lib/cn";

type FormErrors = Partial<Record<string, string>>;

type OrderRequestFormProps = {
  kind: ShopKind;
};

function todayInputValue() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function OrderRequestForm({ kind }: OrderRequestFormProps) {
  const copy = shopCopy[kind];
  const products = productsFor(kind);
  const quantityOptions =
    kind === "tire" ? tireQuantityOptions : batteryQuantityOptions;
  const defaultQuantity = kind === "tire" ? "4" : "1";
  const fieldId = (name: string) => `${kind}-${name}`;

  const [submitted, setSubmitted] = useState(false);
  const [liveSubmit, setLiveSubmit] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [size, setSize] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(defaultQuantity);
  const [install, setInstall] = useState(true);
  const [location, setLocation] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const live = formsAreLive();
  const asapSelected = preferredTime === "asap";

  const visibleProducts = useMemo(
    () => filterProducts(products, size),
    [products, size],
  );
  const catalogReady = products.length > 0;
  const sizeNarrowed = normalizeListedSize(size) && visibleProducts.length === 0;

  useEffect(() => {
    if (!catalogReady) return;
    const stillVisible =
      productId === customProductId ||
      visibleProducts.some((product) => product.id === productId);
    if (!stillVisible) setProductId("");
  }, [catalogReady, productId, visibleProducts]);

  useEffect(() => {
    if (asapSelected) setPreferredDate(todayInputValue());
  }, [asapSelected]);

  function validate(form: FormData): FormErrors {
    const next: FormErrors = {};
    const required = [
      ...(catalogReady ? ["productId"] : []),
      "vehicleYear",
      "vehicleMake",
      "vehicleModel",
      "size",
      "quantity",
      "location",
      "phone",
      "email",
      "preferredTime",
    ];

    if (!asapSelected) required.push("preferredDate");
    if (catalogReady) required.push("productId");

    for (const field of required) {
      const value = String(form.get(field) ?? "").trim();
      if (!value) next[field] = "This field is required.";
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
    if (asapSelected) form.set("preferredDate", todayInputValue());
    if (!catalogReady) form.set("productId", customProductId);

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      const firstKey = Object.keys(validationErrors)[0];
      const el = firstKey ? document.getElementById(fieldId(firstKey)) : null;
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus();
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSending(true);

    const selectedId = String(form.get("productId") ?? customProductId);
    const selected = products.find((product) => product.id === selectedId);
    const sizeValue = String(form.get("size") ?? "").trim();
    const productName = selected
      ? `${selected.brand} ${selected.name} (${selected.size})`
      : `Request by size (${sizeValue})`;

    const fields: Record<string, string> = {
      _subject: copy.subject,
      formType: copy.formType,
      productId: selectedId,
      productName,
      quantity: String(form.get("quantity") ?? ""),
      vehicleYear: String(form.get("vehicleYear") ?? ""),
      vehicleMake: String(form.get("vehicleMake") ?? ""),
      vehicleModel: String(form.get("vehicleModel") ?? ""),
      size: sizeValue,
      install: install ? "yes" : "no",
      installLabel: install ? copy.installLabel : "No installation requested",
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
    setSize("");
    setProductId("");
    setQuantity(defaultQuantity);
    setInstall(true);
    setLocation("");
    setPreferredTime("");
    setPreferredDate("");
    formEl.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div
      id={`${kind}-order-form`}
      className="rounded-xl border border-primary/10 bg-white/95 p-5 shadow-sm sm:p-8"
    >
      <div className="border-b border-primary/10 pb-5">
        <h2 className="font-display text-xl font-extrabold uppercase text-primary sm:text-2xl">
          {copy.title}
        </h2>
        <ol className="mt-4 space-y-2 text-sm text-muted">
          <li>1. Tell us the vehicle, size, and whether you want installation.</li>
          <li>2. We confirm availability and reply within 24 hours.</li>
          <li>3. You pay only after we confirm the part. Then we schedule the visit.</li>
        </ol>
        <p className="mt-4 text-xs text-muted">
          {live ? site.forms.liveNote : site.forms.demoNote}
        </p>
      </div>

      {submitted ? (
        <div
          className="mt-6 rounded-lg border border-primary/15 bg-surface-muted p-5"
          role="status"
        >
          <p className="text-base font-semibold text-primary">
            Order request received
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {liveSubmit
              ? site.forms.orderSuccessLive
              : site.forms.orderSuccessDemo}
          </p>
          <p className="mt-3 text-sm font-medium text-primary">
            We do not charge your credit card until your product ships.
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
              <p className="mb-2 text-xs leading-relaxed text-muted">
                Do not pay yet unless GA5 already asked you to. After we confirm
                the part, we will text or email a Stripe payment link.
              </p>
              <StripePayButton className="w-full" note={false} />
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div className="rounded-lg bg-accent/10 px-4 py-3 text-sm text-primary">
            {catalogReady ? availabilityNote : copy.emptyCatalog}
          </div>

          {catalogReady ? (
            <fieldset
              id={fieldId("productId")}
              tabIndex={-1}
              aria-invalid={!!errors.productId}
            >
              <legend className="text-sm font-medium text-primary">
                {copy.productLegend}
                <span className="ml-1 text-accent" aria-hidden>
                  *
                </span>
                <span className="sr-only"> (required)</span>
              </legend>
              {sizeNarrowed ? (
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  No listed {kind} matches that size yet. Request it anyway and
                  we will look it up.
                </p>
              ) : null}
              <div className="mt-3 space-y-2">
                {visibleProducts.map((product) => {
                  const id = fieldId(`product-${product.id}`);
                  return (
                    <label
                      key={product.id}
                      htmlFor={id}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-3",
                        productId === product.id
                          ? "border-accent bg-accent/5"
                          : "border-primary/15 bg-white",
                      )}
                    >
                      <input
                        id={id}
                        type="radio"
                        name="productId"
                        value={product.id}
                        checked={productId === product.id}
                        onChange={() => setProductId(product.id)}
                        className="mt-1"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-primary">
                          {product.brand} {product.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">
                          {product.size}
                        </span>
                        <span className="mt-1 block text-xs text-muted">
                          {availabilityNote}
                        </span>
                      </span>
                      <span className="font-display text-base font-extrabold text-accent">
                        {product.startingPrice}
                      </span>
                    </label>
                  );
                })}
                <label
                  htmlFor={fieldId("product-custom")}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-3",
                    productId === customProductId
                      ? "border-accent bg-accent/5"
                      : "border-primary/15 bg-white",
                  )}
                >
                  <input
                    id={fieldId("product-custom")}
                    type="radio"
                    name="productId"
                    value={customProductId}
                    checked={productId === customProductId}
                    onChange={() => setProductId(customProductId)}
                    className="mt-1"
                  />
                  <span className="text-sm font-medium text-primary">
                    {copy.customProduct}
                  </span>
                </label>
              </div>
              {errors.productId ? (
                <p className="mt-1.5 text-xs text-accent">{errors.productId}</p>
              ) : null}
            </fieldset>
          ) : (
            <input type="hidden" name="productId" value={customProductId} />
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <FormField
              label="Vehicle year"
              htmlFor={fieldId("vehicleYear")}
              required
              helper={errors.vehicleYear}
            >
              <input
                id={fieldId("vehicleYear")}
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
              htmlFor={fieldId("vehicleMake")}
              required
              helper={errors.vehicleMake}
            >
              <input
                id={fieldId("vehicleMake")}
                name="vehicleMake"
                type="text"
                required
                className={inputClassName}
                placeholder="Chevrolet"
                aria-invalid={!!errors.vehicleMake}
              />
            </FormField>
            <FormField
              label="Model"
              htmlFor={fieldId("vehicleModel")}
              required
              helper={errors.vehicleModel}
            >
              <input
                id={fieldId("vehicleModel")}
                name="vehicleModel"
                type="text"
                required
                className={inputClassName}
                placeholder="Cruze"
                aria-invalid={!!errors.vehicleModel}
              />
            </FormField>
          </div>

          <FormField
            label={copy.sizeLabel}
            htmlFor={fieldId("size")}
            required
            helper={errors.size ?? copy.sizeHelper}
          >
            <input
              id={fieldId("size")}
              name="size"
              type="text"
              required
              value={size}
              onChange={(event) => setSize(event.target.value)}
              className={inputClassName}
              placeholder={copy.sizePlaceholder}
              aria-invalid={!!errors.size}
            />
          </FormField>

          <FormField
            label={copy.quantityLabel}
            htmlFor={fieldId("quantity")}
            required
            helper={errors.quantity}
          >
            <select
              id={fieldId("quantity")}
              name="quantity"
              required
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              className={inputClassName}
              aria-invalid={!!errors.quantity}
            >
              {quantityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>

          <label className="flex items-start gap-3 rounded-lg border border-primary/15 px-3 py-3">
            <input
              type="checkbox"
              name="installRequested"
              checked={install}
              onChange={(event) => setInstall(event.target.checked)}
              className="mt-1"
            />
            <span>
              <span className="block text-sm font-medium text-primary">
                {copy.installLabel}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-muted">
                {copy.installNote}
              </span>
            </span>
          </label>

          <FormField
            label="Your location"
            htmlFor={fieldId("location")}
            required
            helper={
              errors.location ??
              "Address, parking lot, or cross streets where we should meet you."
            }
          >
            <input
              id={fieldId("location")}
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
            htmlFor={fieldId("phone")}
            required
            helper={errors.phone ?? "We call or text to confirm."}
          >
            <input
              id={fieldId("phone")}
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
            htmlFor={fieldId("email")}
            required
            helper={errors.email ?? "We email you when the part is confirmed."}
          >
            <input
              id={fieldId("email")}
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
            label="Preferred time"
            htmlFor={fieldId("preferredTime")}
            required
            helper={
              errors.preferredTime ??
              "A request, not a booked appointment. We confirm after the part is available."
            }
          >
            <select
              id={fieldId("preferredTime")}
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
            <input type="hidden" name="preferredDate" value={todayInputValue()} />
          ) : (
            <FormField
              label="Preferred date"
              htmlFor={fieldId("preferredDate")}
              required
              helper={errors.preferredDate}
            >
              <input
                id={fieldId("preferredDate")}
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
            htmlFor={fieldId("notes")}
            helper="Optional — brand preference, used vs new, parking notes."
          >
            <textarea
              id={fieldId("notes")}
              name="notes"
              rows={3}
              className={inputClassName}
              placeholder={
              kind === "tire"
                ? "Example: Four tires, prefer a known brand if the price is close."
                : "Example: The car would not start this morning."
            }
            />
          </FormField>

          <p className="text-sm text-muted">
            Submitting does not reserve the part or the time. We confirm both,
            and we do not charge your credit card until your product ships.
          </p>

          {submitError ? (
            <p className="text-sm font-medium text-accent" role="alert">
              {submitError}
            </p>
          ) : null}

          <Button type="submit" className="w-full" disabled={sending}>
            {sending ? "Sending…" : site.ctas.submitOrder}
          </Button>
        </form>
      )}
    </div>
  );
}

function normalizeListedSize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "").length >= 3;
}
