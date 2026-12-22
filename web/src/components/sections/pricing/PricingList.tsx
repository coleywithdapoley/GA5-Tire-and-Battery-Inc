import Link from "next/link";
import {
  mountBalanceTiers,
  pricingCopy,
  pricingItems,
  pricingCategories,
  mobileServiceFeeAmount,
} from "@/content/pricing";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { requestHref } from "@/lib/requestLinks";
import { Section } from "@/components/ui/Section";

export function PricingList() {
  return (
    <>
      {/* TIRE INSTALLATION PACKAGES */}

      <Section className="bg-white py-10 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#B91030]">
              Professional Mobile Installation
            </p>

            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-primary sm:text-4xl">
              {pricingCopy.mountTitle}
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Choose the number of tires you need installed.
              Every standard installation package includes
              mounting, balancing and installation at your
              location.
            </p>

            <p className="mt-4 text-sm font-semibold text-primary">
              No waiting rooms. No unnecessary trips to a tire shop.
              Professional installation brought directly to you.
            </p>

            <Link
              href="/shop/tires"
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#CF1235] px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Shop Tires Online
            </Link>

            <p className="mt-3 text-sm font-semibold text-[#B91030]">
              Free Nationwide Tire Shipping
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-sm">
            <img
              src="/images/pricing-four-tires.png"
              alt="Professional tire mounting balancing and installation"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>

        {/* FOUR INSTALLATION CARDS */}

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {mountBalanceTiers.map((tier) => (
            <article
              key={tier.id}
              className={`relative flex h-full flex-col rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${
                tier.bestValue
                  ? "border-2 border-[#CF1235]"
                  : "border-primary/15"
              }`}
            >
              {tier.bestValue ? (
                <span className="mb-3 self-start rounded-full bg-[#CF1235] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Best Value
                </span>
              ) : (
                <span className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">
                  Installation Package
                </span>
              )}

              <h3 className="font-display text-2xl font-extrabold uppercase text-primary">
                {tier.classLabel}
              </h3>

              <p className="mt-2 text-sm text-muted">
                Mount, Balance & Install
              </p>

              <div className="mt-5">
                <p className="font-display text-4xl font-extrabold text-[#B91030] sm:text-5xl">
                  {tier.price}
                </p>

                <p className="mt-1 text-sm text-muted">
                  Installation labor
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-primary/10 pt-5">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="text-muted">
                    Installation
                  </span>

                  <span className="font-semibold text-primary">
                    {tier.price}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="text-muted">
                    Mobile service fee
                  </span>

                  <span className="font-semibold text-primary">
                    ${mobileServiceFeeAmount}
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#E3EAF2] p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-muted">
                  Estimated Service Total
                </p>

                <p className="mt-1 font-display text-3xl font-extrabold text-[#B91030]">
                  ${tier.total}
                </p>
              </div>

              <p className="mt-4 text-center text-sm font-bold text-primary">
                Tires sold separately.
              </p>

              <p className="mb-5 mt-1 text-center text-xs leading-relaxed text-muted">
                Additional travel or specialty service charges
                may apply.
              </p>

              <Link
                href={requestHref("mount-balance", {
                  quantity: tier.quantity,
                })}
                className="mt-auto flex min-h-12 w-full items-center justify-center rounded-lg bg-[#CF1235] px-4 py-3 text-center text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                Request Installation
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-5 text-center text-sm leading-relaxed text-muted">
          The $25 mobile service fee applies once per visit.
          Standard installation packages are available in eligible
          service areas.
        </p>
      </Section>

      {/* ORGANIZED SERVICE CATEGORIES */}

      <Section className="bg-[#E3EAF2] py-10 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#B91030]">
            Convenient On-Site Services
          </p>

          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-primary sm:text-4xl">
            Explore Our Service Pricing
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted">
            Select a service category to review standard rates.
            Estimated service totals include the $25 mobile
            service fee.
          </p>
        </div>

        <div className="mt-8 space-y-5">
          {pricingCategories.map((category) => (
            <details
              key={category.id}
              className="group overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 border-l-4 border-[#CF1235] bg-[#0B1D35] p-5 sm:p-7 [&::-webkit-details-marker]:hidden">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#CF1235] text-white sm:h-14 sm:w-14">
                    <ServiceIcon
                      icon={
                        category.id === "tires"
                          ? "tire"
                          : category.id === "batteries"
                            ? "battery"
                            : "lockout"
                      }
                      className="h-7 w-7"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-extrabold uppercase text-white sm:text-2xl">
                      {category.title}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-[#DCE5F0] sm:text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl font-bold text-white transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <div className="border-t border-primary/10">
                {pricingItems
                  .filter(
                    (item) => item.category === category.id,
                  )
                  .map((item) => (
                    <div
                      key={item.id}
                      className="border-b border-primary/10 p-5 even:bg-[#F1F5F9] last:border-b-0 sm:p-7"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 flex-1 items-start gap-3">
                          <ServiceIcon
                            icon={item.icon}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3EAF2] text-primary"
                          />

                          <div>
                            <h4 className="text-base font-bold text-primary sm:text-lg">
                              {item.name}
                            </h4>

                            <p className="mt-1 text-sm leading-relaxed text-muted">
                              {item.note}
                            </p>

                            <p className="mt-2 text-sm font-medium text-primary">
                              {item.priceDetail}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center justify-between gap-5 sm:flex-col sm:items-end sm:gap-2">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                              Starting Total
                            </p>

                            <p className="font-display text-2xl font-extrabold text-[#B91030]">
                              {item.comeOut}
                            </p>
                          </div>

                          <Link
                            href={requestHref(
                              item.requestServiceId,
                            )}
                            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#CF1235] px-5 py-2.5 text-center text-sm font-bold text-white transition-opacity hover:opacity-90"
                          >
                            Request Service
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}

                {category.id === "tires" ? (
                  <div className="border-t border-primary/10 p-5 sm:p-7">
                    <h4 className="text-base font-bold text-primary">
                      Additional Tire & Wheel Services
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Contact GA5 for pricing on tire balancing,
                      rotations, seasonal tire swaps and TPMS
                      services.
                    </p>

                    <Link
                      href="/request"
                      className="mt-3 inline-flex text-sm font-bold text-[#B91030] hover:underline"
                    >
                      Request a Custom Quote →
                    </Link>
                  </div>
                ) : null}

                {category.id === "batteries" ? (
                  <div className="border-t-4 border-[#CF1235] bg-[#E3EAF2] p-5 sm:p-7">
                    <h4 className="font-display text-lg font-extrabold uppercase text-primary">
                      Free Battery Installation
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Purchase a qualifying automotive battery through GA5,
                      including Interstate Batteries,
                      and receive free standard installation.
                      The $25 mobile service fee still applies.
                      Battery purchase required. Starting service total: $25.
                      Battery sold separately. Additional charges may apply.
                    </p>

                    <Link
                      href="/shop/batteries#battery-request"
                      className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#CF1235] px-5 py-3 text-sm font-bold text-white hover:opacity-90"
                    >
                      Redeem Battery Offer
                    </Link>
                  </div>
                ) : null}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-6 rounded-xl border-l-4 border-[#CF1235] bg-white p-5">
          <p className="text-sm font-bold text-primary">
            Important Pricing Information
          </p>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            {pricingCopy.disclaimer}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            When multiple services are performed during the
            same visit, the standard mobile service fee is
            charged only once.
          </p>
        </div>
      </Section>
    </>
  );
}
