"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  availabilityCopy,
  inBoxZipsByCity,
} from "@/content/availability";
import { site } from "@/content/site";
import {
  checkZipAvailability,
  type ZipCheckResult,
} from "@/lib/zipAvailability";

const resultStyles = {
  "in-box": "border-emerald-300 bg-emerald-50 text-emerald-950",
  "address-review": "border-amber-300 bg-amber-50 text-amber-950",
  nearby: "border-sky-300 bg-sky-50 text-sky-950",
  "po-box": "border-amber-300 bg-amber-50 text-amber-950",
  outside: "border-slate-300 bg-slate-50 text-slate-900",
  invalid: "border-red-300 bg-red-50 text-red-950",
} as const;

function getResultCopy(result: ZipCheckResult) {
  switch (result.coverage) {
    case "in-box":
      return {
        title: availabilityCopy.inBoxTitle,
        body: availabilityCopy.inBoxBody,
        label: "Standard Coverage",
      };

    case "address-review":
      return {
        title: availabilityCopy.reviewTitle,
        body: availabilityCopy.reviewBody,
        label: "Address Review Required",
      };

    case "nearby":
      return {
        title: availabilityCopy.nearbyTitle,
        body: availabilityCopy.nearbyBody,
        label: "Extended Coverage",
      };

    case "po-box":
      return {
        title: availabilityCopy.poBoxTitle,
        body: availabilityCopy.poBoxBody,
        label: "Physical Address Required",
      };

    case "outside":
      return {
        title: availabilityCopy.outsideTitle,
        body: availabilityCopy.outsideBody,
        label: "Installation Options",
      };

    default:
      return {
        title: availabilityCopy.invalidZip,
        body: "",
        label: "Check Your Entry",
      };
  }
}

export function ZipChecker({
  initialZip = "",
}: {
  initialZip?: string;
}) {
  const [zip, setZip] = useState(initialZip);

  const [result, setResult] =
    useState<ZipCheckResult | null>(
      initialZip
        ? checkZipAvailability(initialZip)
        : null
    );

  const [city, setCity] = useState("");

  const cityGroup = inBoxZipsByCity.find(
    (group) => group.city === city
  );

  const resultCopy = result
    ? getResultCopy(result)
    : null;

  function check(value: string) {
    setZip(value);
    setResult(checkZipAvailability(value));
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    check(zip);
  }

  const requestUrl = result?.zip
    ? `/request?zip=${encodeURIComponent(result.zip)}#service-request`
    : "/request#service-request";

  return (
    <div
      id="zip-checker"
      className="scroll-mt-36 overflow-hidden rounded-3xl border-t-8 border-accent bg-white p-5 text-primary shadow-2xl sm:p-8"
    >

      {/* ZIP CHECKER HEADER */}

      <div className="flex items-center gap-4">

        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent text-white"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </div>

        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-primary">
            {availabilityCopy.formTitle}
          </h2>

          <p className="mt-1 text-sm text-slate-600">
            {availabilityCopy.formSubtitle}
          </p>
        </div>

      </div>

      <div className="mt-5 h-1 w-16 rounded-full bg-accent" />

      {/* ZIP CODE INPUT */}

      <form
        onSubmit={handleSubmit}
        className="mt-6"
      >

        <label
          htmlFor="service-zip"
          className="block text-sm font-bold text-primary"
        >
          {availabilityCopy.zipLabel}
        </label>

        <div className="mt-2 flex flex-col gap-2 sm:flex-row">

          <input
            id="service-zip"
            name="zip"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={10}
            placeholder="e.g. 48124"
            value={zip}
            onChange={(event) => {
              setZip(event.target.value);
              setResult(null);
            }}
            aria-describedby="zip-helper"
            aria-invalid={
              result?.coverage === "invalid"
            }
            className="min-h-14 min-w-0 flex-1 rounded-xl border-2 border-slate-300 px-4 py-3 text-lg font-semibold text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />

          <button
            type="submit"
            className="min-h-14 rounded-xl bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-accent-dark"
          >
            {availabilityCopy.submit}
          </button>

        </div>

        <p
          id="zip-helper"
          className="mt-2 text-xs text-slate-500"
        >
          {availabilityCopy.zipHelper}
        </p>

      </form>

      {/* CITY SELECTOR */}

      <div className="mt-6 rounded-xl border border-primary/10 bg-surface-muted p-4">

        <label
          htmlFor="coverage-city"
          className="text-sm font-bold text-primary"
        >
          Not sure of your ZIP? Select a standard coverage city.
        </label>

        <select
          id="coverage-city"
          value={city}
          onChange={(event) =>
            setCity(event.target.value)
          }
          className="mt-3 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        >

          <option value="">Choose a city</option>

          {inBoxZipsByCity.map((group) => (
            <option
              key={group.city}
              value={group.city}
            >
              {group.city}
            </option>
          ))}

        </select>

        {cityGroup && (
          <div className="mt-3 flex flex-wrap gap-2">

            {cityGroup.zips.map((code) => (

              <button
                key={code}
                type="button"
                onClick={() => check(code)}
                className={`min-h-10 rounded-lg border px-3 py-2 text-sm font-bold transition-colors ${
                  result?.zip === code
                    ? "border-accent bg-accent text-white"
                    : "border-accent/30 bg-white text-accent hover:bg-accent hover:text-white"
                }`}
              >
                {code}
              </button>

            ))}

          </div>
        )}

      </div>

      {/* COVERAGE RESULTS */}

      <div aria-live="polite" aria-atomic="true">

        {result && resultCopy && (

          <div
            className={`mt-5 rounded-2xl border p-4 sm:p-5 ${
              resultStyles[result.coverage]
            }`}
          >

            <p className="text-xs font-bold uppercase tracking-wide">

              {resultCopy.label}

              {result.city
                ? ` · ${result.city}, MI`
                : ""}

              {result.zip
                ? ` · ${result.zip}`
                : ""}

            </p>

            <h3 className="mt-2 text-xl font-extrabold">
              {resultCopy.title}
            </h3>

            {resultCopy.body && (
              <p className="mt-2 text-sm leading-relaxed">
                {resultCopy.body}
              </p>
            )}

            {result.coverage === "in-box" && (

              <div className="mt-4 rounded-xl border border-emerald-200 bg-white/70 p-4">

                <p className="text-sm font-semibold text-primary">
                  Standard Mobile Service Fee
                </p>

                <p className="mt-1 font-display text-3xl font-extrabold text-accent">
                  $25
                </p>

                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Applies once per service visit.
                  No additional travel charge for eligible
                  standard coverage addresses.
                  Final address eligibility must be confirmed.
                </p>

              </div>

            )}

            {result.coverage !== "invalid" && (

              <>

                <div className="mt-4 flex flex-wrap gap-2">

                  {result.coverage === "po-box" ? (

                    <Link
                      href="/contact"
                      className="rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-accent-dark"
                    >
                      Contact GA5
                    </Link>

                  ) : result.coverage === "outside" ? (

                    <>

                      <Link
                        href="/contact"
                        className="rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-accent-dark"
                      >
                        Ask About Installation
                      </Link>

                      <Link
                        href="/shop/tires"
                        className="rounded-lg border border-current px-4 py-2.5 text-sm font-bold hover:bg-white/60"
                      >
                        Shop Tires
                      </Link>

                    </>

                  ) : (

                    <>

                      <Link
                        href={requestUrl}
                        className="rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-accent-dark"
                      >

                        {result.coverage === "in-box"
                          ? "Request Service"
                          : "Check My Address"}

                      </Link>

                      <Link
                        href="/pricing"
                        className="rounded-lg border border-current px-4 py-2.5 text-sm font-bold hover:bg-white/60"
                      >
                        View Pricing
                      </Link>

                    </>

                  )}

                </div>

                <p className="mt-3 text-xs leading-relaxed">
                  {availabilityCopy.disclaimer}
                </p>

              </>

            )}

          </div>

        )}

      </div>

      {/* CUSTOMER SUPPORT */}

      <div className="mt-6 border-t border-primary/10 pt-5 text-center">

        <p className="text-sm text-slate-600">
          Need help checking your location?
        </p>

        <a
          className="mt-2 inline-block text-lg font-extrabold text-accent hover:underline"
          href={site.phoneHref}
        >
          {site.phone}
        </a>

      </div>

    </div>
  );
}
