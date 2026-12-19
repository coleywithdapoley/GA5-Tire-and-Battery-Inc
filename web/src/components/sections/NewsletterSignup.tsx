"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { submitLeadForm } from "@/lib/submitForm";
import { formsAreLive } from "@/lib/integrations";
import { inputClassName } from "@/components/ui/FormField";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const value = email.trim();
    if (!value.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }

    setSending(true);
    const result = await submitLeadForm({
      formType: "mailing-list",
      subject: "GA5 mailing list signup",
      email: value,
      _gotcha: "",
    });
    setSending(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }
    setDone(true);
    setEmail("");
  }

  if (done) {
    return (
      <p className="text-sm text-primary" role="status">
        Thanks — you&apos;re on the list
        {formsAreLive() ? "." : " (saved on this device until email delivery is connected)."}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2" noValidate>
      <label htmlFor="newsletter-email" className="block text-sm font-medium text-primary">
        Sign up for tire deals, battery offers, manufacturer rebates and seasonal promotions.
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className={`${inputClassName} mt-0 sm:flex-1`}
        />
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
        >
          {sending ? "Signing Up..." : "Sign Up"}
        </button>
      </div>
      {error ? (
        <p className="text-xs text-accent" role="alert">
          {error}
        </p>
      ) : (
        <p className="text-xs text-muted">
          Occasional offers from {site.name}. No spam.
        </p>
      )}
    </form>
  );
}
