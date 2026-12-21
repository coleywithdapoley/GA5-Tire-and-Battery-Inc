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

  return (
    <div
      id="zip-checker"
      className="scroll-mt-36 rounded-3xl bg-white p-5 text-slate-900 shadow-2xl sm:p-8"
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-2xl text-blue-900"
          aria-hidden="true"
        >
          ⌖
        </div>

        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">
            {availabilityCopy.formTitle}
          </h2>

          <p className="mt-1 text-sm text-slate-600">
            {availabilityCopy.formSubtitle}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6"
      >
        <label
          htmlFor="service-zip"
          className="block text-sm font-bold"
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
            className="min-w-0 flex-1 rounded-xl border-2 border-slate-300 px-4 py-3 text-lg font-semibold focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />

          <button
            type="submit"
            className="rounded-xl bg-[#0b3574] px-5 py-3 font-bold text-white transition hover:bg-[#164b98]"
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

      <div className="mt-6 border-t border-slate-200 pt-5">
        <label
          htmlFor="coverage-city"
          className="text-sm font-semibold text-slate-700"
        >
          Not sure of your ZIP? Select a standard coverage city.
        </label>

        <select
          id="coverage-city"
          value={city}
          onChange={(event) =>
            setCity(event.target.value)
          }
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-800 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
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
                className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-bold text-blue-900 hover:bg-blue-100"
              >
                {code}
              </button>
            ))}
          </div>
        )}
      </div>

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

            {result.coverage !== "invalid" && (
              <>
                <div className="mt-4 flex flex-wrap gap-2">
                  {result.coverage === "po-box" ? (
                    <Link
                      href="/contact"
                      className="rounded-lg bg-[#0b3574] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#164b98]"
                    >
                      Contact GA5
                    </Link>
                  ) : result.coverage === "outside" ? (
                    <>
                      <Link
                        href="/contact"
                        className="rounded-lg bg-[#0b3574] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#164b98]"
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
                        href="/request"
                        className="rounded-lg bg-[#0b3574] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#164b98]"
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

      <p className="mt-5 text-center text-sm text-slate-600">
        Need help?{" "}
        <a
          className="font-bold text-blue-800 hover:underline"
          href={site.phoneHref}
        >
          {site.phone}
        </a>
      </p>
    </div>
  );
}
