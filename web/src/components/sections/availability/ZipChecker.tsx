"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { availabilityCopy } from "@/content/availability";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import {
  checkZipAvailability,
  type ZipCheckResult,
} from "@/lib/zipAvailability";
import { cn } from "@/lib/cn";

type ZipCheckerProps = {
  initialZip?: string;
};

function resultCopy(result: ZipCheckResult) {
  if (result.coverage === "in-box") {
    return {
      title: availabilityCopy.inBoxTitle,
      body: availabilityCopy.inBoxBody,
    };
  }
  if (result.coverage === "nearby") {
    return {
      title: availabilityCopy.nearbyTitle,
      body: availabilityCopy.nearbyBody,
    };
  }
  return {
    title: availabilityCopy.outsideTitle,
    body: availabilityCopy.outsideBody,
  };
}

export function ZipChecker({ initialZip = "" }: ZipCheckerProps) {
  const startingZip = initialZip.replace(/\D/g, "").slice(0, 9);
  const [zip, setZip] = useState(startingZip);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ZipCheckResult | null>(() => {
    if (!startingZip) return null;
    const checked = checkZipAvailability(startingZip);
    return checked.coverage === "invalid" ? null : checked;
  });
  const resultRef = useRef<HTMLDivElement>(null);

  const locationLabel = useMemo(() => {
    if (!result?.zip) return null;
    if (result.city) return `${result.zip} · ${result.city}, MI`;
    return result.zip;
  }, [result]);

  useEffect(() => {
    if (!result) return;
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [result]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const checked = checkZipAvailability(zip);
    if (checked.coverage === "invalid") {
      setError(availabilityCopy.invalidZip);
      setResult(null);
      return;
    }
    setError(null);
    setResult(checked);
  }

  return (
    <div className="mx-auto max-w-xl rounded-xl border border-primary/10 bg-white p-5 shadow-sm sm:p-8">
      <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-2xl">
        {availabilityCopy.formTitle}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {availabilityCopy.formSubtitle}
      </p>

      <form className="mt-5" onSubmit={handleSubmit} noValidate>
        <FormField
          label={availabilityCopy.zipLabel}
          htmlFor="availability-zip"
          required
          helper={availabilityCopy.zipHelper}
        >
          <input
            id="availability-zip"
            name="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={10}
            value={zip}
            onChange={(event) => {
              setZip(event.target.value);
              if (error) setError(null);
            }}
            className={inputClassName}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "availability-zip-error" : undefined}
            placeholder="48141"
          />
        </FormField>
        {error ? (
          <p
            id="availability-zip-error"
            className="mt-2 text-sm font-medium text-accent"
            role="alert"
          >
            {error}
          </p>
        ) : null}
        <Button type="submit" className="mt-4 w-full sm:w-auto">
          {availabilityCopy.submit}
        </Button>
      </form>

      <div className="mt-6 scroll-mb-24" aria-live="polite" ref={resultRef}>
        {result && result.coverage !== "invalid" ? (
          <div
            className={cn(
              "rounded-xl border px-4 py-4 sm:px-5",
              result.coverage === "in-box"
                ? "border-primary/15 bg-surface-muted"
                : "border-accent/20 bg-accent/5",
            )}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              {locationLabel}
            </p>
            <h3 className="mt-1 font-display text-lg font-extrabold uppercase text-primary">
              {resultCopy(result).title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {resultCopy(result).body}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {availabilityCopy.disclaimer}
            </p>
            <div className="mt-4 flex flex-row flex-wrap gap-2">
              {result.coverage === "outside" ? (
                <>
                  <Button href="/shop/tires">{availabilityCopy.shopCta}</Button>
                  <Button href="/contact" variant="secondary">
                    {availabilityCopy.contactCta}
                  </Button>
                </>
              ) : (
                <>
                  <Button href="/request">{availabilityCopy.requestCta}</Button>
                  <Button href={site.phoneHref} variant="secondary">
                    {site.ctas.callNow}
                  </Button>
                </>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
