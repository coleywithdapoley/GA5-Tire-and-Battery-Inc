
"use client";

import { useState, type FormEvent } from "react";
import {
  batteryQuantityOptions,
  customProductId,
  productsFor,
  shopCopy,
  tireQuantityOptions,
  type ShopKind,
} from "@/content/catalog";
import { site } from "@/content/site";
import { inputClassName } from "@/components/ui/FormField";
import { formsAreLive } from "@/lib/integrations";
import { submitLeadForm } from "@/lib/submitForm";

type OrderRequestFormProps = {
  kind: ShopKind;
};

export function OrderRequestForm({
  kind,
}: OrderRequestFormProps) {
  const copy = shopCopy[kind];
  const products = productsFor(kind);

  const quantityOptions =
    kind === "tire"
      ? tireQuantityOptions
      : batteryQuantityOptions;

  const [install, setInstall] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const live = formsAreLive();

  const fieldId = (name: string) => `${kind}-${name}`;

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (sending) return;

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    const name = String(form.get("name") ?? "").trim();
    const contact = String(form.get("contact") ?? "").trim();
    const vehicle = String(form.get("vehicle") ?? "").trim();
    const zip = String(form.get("zip") ?? "").trim();
    const quantity = String(form.get("quantity") ?? "1");

    const productId =
      String(form.get("productId") ?? "") ||
      customProductId;

    const selected = products.find(
      (product) => product.id === productId
    );

    const emailValid =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

    const digits = contact.replace(/\D/g, "");

    const phoneValid =
      !contact.includes("@") &&
      /^[+\d\s().-]+$/.test(contact) &&
      (digits.length === 10 ||
        (digits.length === 11 && digits.startsWith("1")));

    setError("");

    if (!name || (!vehicle && !selected)) {
      setError(
        "Please provide your name and vehicle or product information."
      );
      return;
    }

    if (!emailValid && !phoneValid) {
      setError("Please enter a valid email or phone number.");
      return;
    }

    if (!/^\d{5}$/.test(zip)) {
      setError("Please enter a valid five-digit ZIP code.");
      return;
    }

    if (!live) {
      setError("Online requests are unavailable. Please contact us directly.");
      return;
    }

    const fields: Record<string, string> = {
      _subject: copy.subject,
      formType: copy.formType,
      name,
      phone: phoneValid ? contact : "",
      email: emailValid ? contact : "",
      productId,
      productName: selected
        ? `${selected.brand} ${selected.name} (${selected.size})`
        : `Request for ${kind}`,
      vehicle,
      vehicleYear: "",
      vehicleMake: "",
      vehicleModel: "",
      size: selected?.size ?? "",
      quantity,
      location: zip,
      zip,
      install: install ? "yes" : "no",
      installLabel: install
        ? "Mobile installation requested"
        : "Shipping requested",
      preferredDate: "",
      preferredTime: "",
      notes: [
        `Customer: ${name}`,
        `Vehicle or product information: ${vehicle}`,
        `ZIP code: ${zip}`,
        `Quantity: ${quantity}`,
        `Mobile installation: ${install ? "Yes" : "No"}`,
      ].join("\n"),
    };

    setSending(true);

    try {
      const result = await submitLeadForm(fields);

      if (!result.ok) {
        setError(result.error);
        return;
      }

      if (result.mode !== "live") {
        setError(
          "Your request was not sent. Please contact us directly."
        );
        return;
      }

      setSubmitted(true);
      formElement.reset();
      setInstall(false);
    } catch {
      setError(
        "Unable to send your request. Please try again or contact us."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div
      id={`${kind}-order-form`}
      className="mx-auto w-full max-w-2xl rounded-xl border border-primary/10 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 className="font-display text-xl font-extrabold text-primary">
        {kind === "tire"
          ? "Request Tires"
          : "Request a Battery"}
      </h2>

      <p className="mt-2 text-sm text-muted">
        Tell us what you need and our team will confirm
        pricing, availability and delivery options.
      </p>

      {submitted ? (
        <div
          role="status"
          className="mt-5 rounded-lg bg-surface-muted p-5"
        >
          <p className="font-semibold text-primary">
            Thank you! Your request has been received.
          </p>

          <p className="mt-2 text-sm text-muted">
            Our team will contact you to confirm your
            product details and available shipping or
            installation options.
          </p>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setError("");
            }}
            className="mt-4 text-sm font-semibold text-accent underline"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-5 space-y-4"
        >
          <div>
            <label
              htmlFor={fieldId("name")}
              className="mb-1 block text-sm font-medium"
            >
              Full name
            </label>
            <input
              id={fieldId("name")}
              name="name"
              autoComplete="name"
              required
              className={inputClassName}
              placeholder="First and last name"
            />
          </div>

          <div>
            <label
              htmlFor={fieldId("contact")}
              className="mb-1 block text-sm font-medium"
            >
              Phone number or email
            </label>
            <input
              id={fieldId("contact")}
              name="contact"
              required
              className={inputClassName}
              placeholder="How can we reach you?"
            />
          </div>

          <div>
            <label
              htmlFor={fieldId("vehicle")}
              className="mb-1 block text-sm font-medium"
            >
              Vehicle or product size
            </label>
            <input
              id={fieldId("vehicle")}
              name="vehicle"
              className={inputClassName}
              placeholder={
                kind === "tire"
                  ? "2020 Ford Escape or 225/65R17"
                  : "2020 Ford Escape or Group 35"
              }
            />
          </div>

          {products.length > 0 && (
            <div>
              <label
                htmlFor={fieldId("productId")}
                className="mb-1 block text-sm font-medium"
              >
                Product selection (optional)
              </label>
              <select
                id={fieldId("productId")}
                name="productId"
                className={inputClassName}
                defaultValue=""
              >
                <option value="">
                  Help me find a product
                </option>

                {products.map((product) => (
                  <option
                    key={product.id}
                    value={product.id}
                  >
                    {product.brand} {product.name}
                    {" - "}
                    {product.size}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={fieldId("quantity")}
                className="mb-1 block text-sm font-medium"
              >
                Quantity
              </label>
              <select
                id={fieldId("quantity")}
                name="quantity"
                defaultValue="1"
                className={inputClassName}
              >
                {quantityOptions.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={fieldId("zip")}
                className="mb-1 block text-sm font-medium"
              >
                ZIP code
              </label>
              <input
                id={fieldId("zip")}
                name="zip"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                required
                className={inputClassName}
                placeholder="48202"
              />
            </div>
          </div>

          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={install}
              onChange={(event) =>
                setInstall(event.target.checked)
              }
              className="mt-1"
            />
            <span>
              I'm also interested in mobile installation
              in eligible service areas.
            </span>
          </label>

          {!live && (
            <p className="text-sm text-muted">
              Online requests are currently unavailable.
              Please call or text us directly.
            </p>
          )}

          {error && (
            <p role="alert" className="text-sm text-accent">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={sending || !live}
            className="w-full rounded-lg bg-accent px-5 py-3 text-sm font-bold text-white disabled:opacity-50"
          >
            {sending
              ? "Sending..."
              : "Request Pricing & Availability"}
          </button>

          <p className="text-center text-xs text-muted">
            No payment required to submit a request.
          </p>
        </form>
      )}

      <p className="mt-4 text-center text-sm text-muted">
        Need assistance?{" "}
        <a
          href={site.phoneHref}
          className="font-semibold text-accent underline"
        >
          Call us
        </a>
        {" or "}
        <a
          href={site.smsHref}
          className="font-semibold text-accent underline"
        >
          send a text
        </a>
        .
      </p>
    </div>
  );
}
