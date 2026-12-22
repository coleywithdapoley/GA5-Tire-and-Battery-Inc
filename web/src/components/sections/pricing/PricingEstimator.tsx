"use client";

import { useState } from "react";
import Link from "next/link";
import {
  mountBalanceTiers,
  mobileServiceFeeAmount,
  pricingItems,
  pricingCopy,
} from "@/content/pricing";
import { checkZipAvailability } from "@/lib/zipAvailability";
import { requestHref } from "@/lib/requestLinks";
import { Section } from "@/components/ui/Section";

const inputClass =
  "mt-2 min-h-12 w-full rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm text-primary outline-none focus:border-[#CF1235] focus:ring-2 focus:ring-[#CF1235]/20";

export function PricingEstimator() {
  const [service, setService] = useState("mount-balance");
  const [quantity, setQuantity] = useState(1);
  const [source, setSource] = useState("");
  const [zip, setZip] = useState("");

  const isTireInstallation = service === "mount-balance";
  const isBatteryInstallation = service === "battery-replace";

  const showSource =
    isTireInstallation || isBatteryInstallation;

  const selectedTier = mountBalanceTiers.find(
    (tier) => tier.quantity === quantity,
  );

  const selectedItem = pricingItems.find(
    (item) => item.id === service,
  );

  const qualifiesForBatteryPromo =
    isBatteryInstallation && source === "ga5";

  const labor = isTireInstallation
    ? selectedTier?.installation ?? 35
    : qualifiesForBatteryPromo
      ? 0
      : selectedItem?.labor ?? 0;

  const total = labor + mobileServiceFeeAmount;

  const variablePrice =
    isBatteryInstallation && !qualifiesForBatteryPromo;

  const zipResult = checkZipAvailability(zip);

  const coverageMessages = {
    "in-box":
      "Your ZIP code is within our standard service area. The standard $25 mobile service fee applies.",

    nearby:
      "Your ZIP code is in a nearby service area. Additional travel charges may apply.",

    "address-review":
      "Your exact service address must be reviewed before availability and final pricing can be confirmed.",

    "po-box":
      "This ZIP code is associated with a P.O. Box. Please enter the ZIP code of your physical service location.",

    outside:
      "Your ZIP code is outside our standard service coverage. Contact GA5 to confirm availability and any additional travel charges.",

    invalid:
      "Please enter a valid ZIP code.",
  };

  const validRequestZip =
    zip.length === 5 &&
    zipResult.coverage !== "invalid" &&
    zipResult.coverage !== "po-box";

  const requestServiceId = isTireInstallation
    ? "mount-balance"
    : selectedItem?.requestServiceId;

  const requestUrl = requestHref(requestServiceId, {
    quantity: isTireInstallation ? quantity : undefined,
    zip: zipResult.zip ?? undefined,
    source:
      showSource &&
      (source === "ga5" || source === "third-party")
        ? source
        : undefined,
  });

  return (
    <Section className="bg-[#E3EAF2] py-12 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-[#CF1235]">
          Plan Your Service
        </p>

        <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-primary sm:text-4xl">
          {pricingCopy.estimateTitle}
        </h2>

        <p className="mt-4 text-base leading-relaxed text-muted">
          {pricingCopy.estimateIntro}
        </p>
      </div>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
        {/* ESTIMATOR IMAGE AND INFORMATION */}

        <div>
          <div className="overflow-hidden rounded-2xl shadow-sm">
            <img
              src="/images/pricing-estimate.png"
              alt="Customer reviewing mobile tire and battery service pricing"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-6 rounded-2xl border-t-4 border-[#CF1235] bg-[#0B1D35] p-6">
            <h3 className="font-display text-xl font-extrabold uppercase text-white">
              Know Before You Book
            </h3>

            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white">
              <li>✓ Transparent service pricing</li>
              <li>✓ One standard mobile service fee per visit</li>
              <li>✓ No obligation to request an estimate</li>
              <li>✓ Service availability based on your location</li>
              <li>✓ Final pricing confirmed before service</li>
            </ul>

            <p className="mt-5 text-sm leading-relaxed text-[#DCE5F0]">
              GA5 brings professional tire and battery services
              directly to your location in eligible service areas.
            </p>
          </div>
        </div>

        {/* INTERACTIVE ESTIMATOR */}

        <div className="overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-lg">
          <h3 className="bg-[#0B1D35] border-b-4 border-[#CF1235] px-5 py-5 font-display text-2xl font-extrabold text-white sm:px-8">
            Calculate Your Estimate
          </h3>

          <div className="space-y-5 p-5 sm:p-8">
            {/* SERVICE SELECTION */}

            <div>
              <label
                htmlFor="estimate-service"
                className="text-sm font-bold text-primary"
              >
                Select your service
              </label>

              <select
                id="estimate-service"
                value={service}
                onChange={(event) => {
                  setService(event.target.value);
                  setSource("");
                }}
                className={inputClass}
              >
                <option value="mount-balance">
                  Mount, Balance & Install
                </option>

                {pricingItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {/* TIRE QUANTITY */}

            {isTireInstallation ? (
              <div>
                <p className="text-sm font-bold text-primary">
                  Number of tires
                </p>

                <div className="mt-2 grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((number) => (
                    <button
                      key={number}
                      type="button"
                      aria-pressed={quantity === number}
                      onClick={() => setQuantity(number)}
                      className={`min-h-14 rounded-lg border px-2 py-3 text-sm font-bold transition-colors ${
                        quantity === number
                          ? "border-[#CF1235] bg-[#CF1235] text-white"
                          : "border-[#0B1D35]/30 bg-white text-primary hover:border-[#CF1235] hover:bg-[#FFF1F3]"
                      }`}
                    >
                      {number}
                      <span className="block text-xs">
                        {number === 1 ? "Tire" : "Tires"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* PRODUCT PURCHASE SOURCE */}

            {showSource ? (
              <div>
                <label
                  htmlFor="estimate-source"
                  className="text-sm font-bold text-primary"
                >
                  Where are you purchasing your{" "}
                  {isTireInstallation ? "tires" : "battery"}?
                </label>

                <select
                  id="estimate-source"
                  value={source}
                  onChange={(event) =>
                    setSource(event.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Select purchase source</option>

                  <option value="ga5">
                    Purchasing through GA5
                  </option>

                  <option value="third-party">
                    Purchased elsewhere
                  </option>

                  <option value="undecided">
                    Not decided yet
                  </option>
                </select>
              </div>
            ) : null}

            {/* BATTERY PROMOTION */}

            {qualifiesForBatteryPromo ? (
              <div className="rounded-lg border-l-4 border-[#CF1235] bg-[#FFF1F3] p-4">
                <p className="font-bold text-[#B91030]">
                  Free Standard Battery Installation
                </p>

                <p className="mt-1 text-sm leading-relaxed text-[#0B1D35]">
                  Available with a qualifying automotive battery purchased
                  through GA5, including Interstate Batteries. Battery price
                  and mobile service fee are separate.
                </p>
              </div>
            ) : null}

            {/* ZIP CODE CHECKER */}

            <div>
              <label
                htmlFor="estimate-zip"
                className="text-sm font-bold text-primary"
              >
                Service ZIP code
              </label>

              <input
                id="estimate-zip"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={zip}
                onChange={(event) =>
                  setZip(
                    event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 5),
                  )
                }
                placeholder="Enter 5-digit ZIP code"
                className={inputClass}
              />

              {zip.length === 5 ? (
                <div
                  role="status"
                  className={`mt-3 rounded-lg border p-3 text-sm leading-relaxed ${
                    zipResult.coverage === "in-box"
                      ? "border-green-200 bg-green-50 text-green-800"
                      : "border-amber-200 bg-amber-50 text-amber-900"
                  }`}
                >
                  {zipResult.city ? (
                    <p className="mb-1 font-bold">
                      {zipResult.city}, Michigan
                    </p>
                  ) : null}

                  {coverageMessages[zipResult.coverage]}
                </div>
              ) : null}
            </div>

            {/* PRICE BREAKDOWN */}

            <div className="rounded-xl border border-[#CBD5E1] border-t-4 border-t-[#CF1235] bg-[#E3EAF2] p-5">
              <h4 className="font-display text-lg font-extrabold uppercase text-primary">
                Your Estimated Cost
              </h4>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted">
                    Service labor
                  </span>

                  <span className="font-bold text-primary">
                    ${labor}
                    {variablePrice ? "+" : ""}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted">
                    Mobile service fee
                  </span>

                  <span className="font-bold text-primary">
                    ${mobileServiceFeeAmount}
                  </span>
                </div>

                {validRequestZip &&
                zipResult.coverage !== "in-box" ? (
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-muted">
                      Additional travel fee
                    </span>

                    <span className="text-right font-semibold text-primary">
                      To be confirmed
                    </span>
                  </div>
                ) : null}
              </div>

              <div
                aria-live="polite"
                className="mt-5 border-t border-primary/15 pt-5"
              >
                <p className="text-sm font-bold uppercase tracking-wide text-muted">
                  Estimated Starting Total
                </p>

                <p className="mt-1 font-display text-5xl font-extrabold text-[#CF1235]">
                  ${total}
                  {variablePrice ||
                  (validRequestZip &&
                    zipResult.coverage !== "in-box")
                    ? "+"
                    : ""}
                </p>
              </div>

              <p className="mt-4 text-sm font-bold text-primary">
                {isTireInstallation
                  ? "Tires sold separately."
                  : isBatteryInstallation
                    ? "Battery sold separately."
                    : "Products and replacement parts sold separately."}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                Estimate excludes applicable taxes, products,
                replacement parts, additional travel charges
                and nonstandard service requirements.
              </p>
            </div>

            {/* CONTINUE TO REQUEST FORM */}

            {validRequestZip ? (
              <Link
                href={requestUrl}
                className="flex min-h-14 w-full items-center justify-center rounded-lg bg-[#CF1235] px-5 py-4 text-center text-base font-bold text-white transition-colors hover:bg-[#B91030]"
              >
                {zipResult.coverage === "in-box"
                  ? "Continue to Service Request"
                  : "Request Availability & Final Quote"}
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="min-h-14 w-full cursor-not-allowed rounded-lg bg-[#64748B] px-5 py-4 text-base font-bold text-white"
              >
                Enter a Valid Service ZIP Code
              </button>
            )}

            <p className="text-center text-xs leading-relaxed text-muted">
              Requesting service does not require immediate
              payment or guarantee an appointment.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
