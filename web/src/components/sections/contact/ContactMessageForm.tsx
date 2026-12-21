"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { Section } from "@/components/ui/Section";
import { formsAreLive } from "@/lib/integrations";
import { submitLeadForm } from "@/lib/submitForm";

type FormErrors = Partial<Record<string, string>>;

const contactTopics = [
  "General Inquiry",
  "Tire Purchasing",
  "Battery Purchasing",
  "Existing Order",
  "Shipping & Delivery",
  "Returns & Warranties",
  "Mobile Installation",
  "Payments & Special Offers",
  "Other",
] as const;

export function ContactMessageForm() {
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

    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const topic = String(form.get("topic") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!name) {
      next.name = "Please enter your name.";
    }

    if (!phone) {
      next.phone = "Please enter your phone number.";
    } else if (phone.replace(/\D/g, "").length < 10) {
      next.phone = "Enter a valid phone number.";
    }

    if (!email) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Enter a valid email address.";
    }

    if (
      !contactTopics.some((option) => option === topic)
    ) {
      next.topic = "Please select an inquiry topic.";
    }

    if (!message) {
      next.message = "Please enter a message.";
    }

    return next;
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (sending) return;

    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const validationErrors = validate(form);

    setSubmitError(null);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSending(true);

    const topic = String(form.get("topic") ?? "").trim();
    const orderNumber = String(
      form.get("orderNumber") ?? ""
    ).trim();

    const message = String(
      form.get("message") ?? ""
    ).trim();

    const formattedMessage = [
      `Inquiry topic: ${topic}`,
      `Order number: ${orderNumber || "Not provided"}`,
      "",
      "Customer message:",
      message,
    ].join("\n");

    try {
      const result = await submitLeadForm({
        _subject: `GA5 Customer Support - ${topic}`,
        formType: "contact-message",
        name: String(form.get("name") ?? "").trim(),
        phone: String(form.get("phone") ?? "").trim(),
        email: String(form.get("email") ?? "").trim(),
        message: formattedMessage,
      });

      if (!result.ok) {
        setSubmitError(result.error);
        return;
      }

      setLiveSubmit(result.mode === "live");
      setSubmitted(true);
      formEl.reset();

    } catch {
      setSubmitError(
        "We could not submit your message. Please try again or contact our customer support team directly."
      );
    } finally {
      setSending(false);
    }
  }

  function resetForm() {
    setSubmitted(false);
    setLiveSubmit(false);
    setSubmitError(null);
    setErrors({});
  }

  return (
    <Section className="py-8 sm:py-14">

      <div
        id="contact-message-form"
        className="mx-auto max-w-5xl scroll-mt-32"
      >

        <div className="mb-6 border-l-4 border-accent pl-4">

          <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
            Send Us a Message
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Complete the form below and our customer support
            team will review your inquiry.
          </p>

        </div>

        <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-lg">

          {/* FORM HEADER */}

          <div
            style={{ backgroundColor: "#0B1F3A" }}
            className="border-b-4 border-accent px-5 py-5 text-white sm:px-8"
          >

            <h3 className="font-display text-lg font-extrabold uppercase sm:text-xl">
              Customer Support Inquiry
            </h3>

            <p className="mt-1 text-sm text-white/85">
              Tell us how we can assist you.
            </p>

          </div>

          <div className="p-5 sm:p-8">

            {/* INTEGRATION STATUS */}

            {!live && (
              <div
                role="status"
                className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900"
              >
                Online message delivery is currently
                unavailable. Please call or email GA5 directly
                if you need assistance.
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {submitted ? (

              <div
                role="status"
                className="rounded-xl border border-primary/10 bg-slate-50 p-6 text-center sm:p-8"
              >

                <div
                  aria-hidden="true"
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl font-extrabold text-white"
                >
                  {liveSubmit ? "✓" : "!"}
                </div>

                <h3 className="mt-4 font-display text-xl font-extrabold uppercase text-primary">
                  {liveSubmit
                    ? "Thank You for Contacting GA5"
                    : "Message Not Delivered"}
                </h3>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  {liveSubmit
                    ? site.forms.messageSuccessLive
                    : "Your form was processed in demonstration mode. Your message was not sent to GA5. Please call or email our team directly."}
                </p>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">

                  <a
                    href={site.phoneHref}
                    className="rounded-lg bg-accent px-6 py-3 text-sm font-extrabold text-white hover:brightness-90"
                  >
                    Call {site.phone}
                  </a>

                  <a
                    href={site.emailHref}
                    className="rounded-lg border border-primary/20 bg-white px-6 py-3 text-sm font-bold text-primary hover:bg-slate-50"
                  >
                    Email Customer Support
                  </a>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg border border-primary/20 bg-white px-6 py-3 text-sm font-bold text-primary hover:bg-slate-50"
                  >
                    Send Another Message
                  </button>

                </div>

              </div>

            ) : (

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                noValidate
              >

                {/* CONTACT INFORMATION */}

                <div>

                  <h4 className="mb-4 border-b border-primary/10 pb-3 font-display text-base font-extrabold uppercase text-primary">
                    Your Contact Information
                  </h4>

                  <div className="grid gap-5 sm:grid-cols-2">

                    <div className="sm:col-span-2">

                      <FormField
                        label="Full Name"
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
                          placeholder="First and last name"
                          className={fieldClass}
                          aria-invalid={!!errors.name}
                          maxLength={150}
                        />

                      </FormField>

                    </div>

                    <FormField
                      label="Phone Number"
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
                        placeholder="(555) 123-4567"
                        className={fieldClass}
                        aria-invalid={!!errors.phone}
                        maxLength={40}
                      />

                    </FormField>

                    <FormField
                      label="Email Address"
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
                        placeholder="you@example.com"
                        className={fieldClass}
                        aria-invalid={!!errors.email}
                        maxLength={254}
                      />

                    </FormField>

                  </div>

                </div>

                {/* INQUIRY INFORMATION */}

                <div>

                  <h4 className="mb-4 border-b border-primary/10 pb-3 font-display text-base font-extrabold uppercase text-primary">
                    How Can We Help?
                  </h4>

                  <div className="grid gap-5 sm:grid-cols-2">

                    <FormField
                      label="Inquiry Topic"
                      htmlFor="contact-topic"
                      required
                      helper={errors.topic}
                    >

                      <select
                        id="contact-topic"
                        name="topic"
                        required
                        defaultValue=""
                        className={`${fieldClass} bg-white`}
                        aria-invalid={!!errors.topic}
                      >

                        <option value="">
                          Select a topic
                        </option>

                        {contactTopics.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}

                      </select>

                    </FormField>

                    <FormField
                      label="Order Number (Optional)"
                      htmlFor="contact-order"
                      helper="If your inquiry concerns an existing order."
                    >

                      <input
                        id="contact-order"
                        name="orderNumber"
                        type="text"
                        placeholder="Enter your order number"
                        className={fieldClass}
                        maxLength={100}
                      />

                    </FormField>

                    <div className="sm:col-span-2">

                      <FormField
                        label="Your Message"
                        htmlFor="contact-message"
                        required
                        helper={
                          errors.message ??
                          "Please include any relevant information about your inquiry."
                        }
                      >

                        <textarea
                          id="contact-message"
                          name="message"
                          rows={6}
                          required
                          placeholder="Tell us how we can assist you..."
                          className={`${fieldClass} resize-y`}
                          aria-invalid={!!errors.message}
                          maxLength={5000}
                        />

                      </FormField>

                    </div>

                  </div>

                </div>

                {/* PRIVACY NOTICE */}

                <p className="rounded-lg border-l-4 border-accent bg-slate-50 px-4 py-3 text-xs leading-relaxed text-muted sm:text-sm">
                  Please do not include credit card numbers,
                  passwords or other sensitive payment
                  information in your message.
                </p>

                {/* SUBMISSION ERROR */}

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800"
                  >
                    {submitError}
                  </div>
                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-8 py-4 text-sm font-extrabold uppercase tracking-wide text-white transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {sending ? "Sending..." : "Send Message"}
                </button>

              </form>

            )}

          </div>

        </div>

        {/* ADDITIONAL CUSTOMER SUPPORT OPTIONS */}

        <p className="mt-6 text-center text-sm text-muted">

          Need help with scheduling an installation?{" "}

          <a
            href="/request"
            className="font-extrabold text-accent hover:underline"
          >
            Request Service
          </a>

          {" · "}

          <a
            href="/faq"
            className="font-extrabold text-accent hover:underline"
          >
            Visit Help Center
          </a>

        </p>

      </div>

    </Section>
  );
}
