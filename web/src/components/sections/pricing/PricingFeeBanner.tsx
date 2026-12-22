import Link from "next/link";
import {
  batteryInstallationPromo,
  pricingCopy,
  mobileServiceFeeAmount,
} from "@/content/pricing";
import { Section } from "@/components/ui/Section";

export function PricingFeeBanner() {
  return (
    <Section className="bg-[#E3EAF2] py-12 sm:py-16">
      <div className="grid items-stretch gap-6 lg:grid-cols-2">

        {/* FREE BATTERY INSTALLATION */}

        <article className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#CF1235] bg-[#0B1D35] shadow-lg">

          <div className="bg-[#CF1235] px-5 py-4 text-center">
            <p className="text-sm font-black uppercase tracking-widest text-white">
              GA5 SPECIAL OFFER
            </p>
          </div>

          <div className="overflow-hidden">
            <img
              src={batteryInstallationPromo.image}
              alt="GA5 technician providing professional automotive battery installation"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col p-6 sm:p-8">

            <p className="text-sm font-black uppercase tracking-widest text-[#FF6478]">
              Purchase Your Battery Through GA5
            </p>

            <h3 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl">
              FREE BATTERY
              <br />
              INSTALLATION
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#DCE5F0]">
              Purchase a qualifying automotive battery through
              GA5, including Interstate Batteries, and receive
              free standard mobile battery installation.
            </p>

            <div className="mt-6 overflow-hidden rounded-xl bg-white">

              <div className="bg-[#CF1235] px-5 py-3">
                <h4 className="text-sm font-black uppercase tracking-wide text-white">
                  Your Installation Savings
                </h4>
              </div>

              <div className="p-5">

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-[#34465B]">
                    Standard installation
                  </span>

                  <span className="text-xl font-black text-[#CF1235]">
                    FREE
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-[#34465B]">
                    Mobile service fee
                  </span>

                  <span className="font-bold text-[#0B1D35]">
                    ${mobileServiceFeeAmount}
                  </span>
                </div>

                <div className="mt-5 border-t border-[#CBD5E1] pt-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#34465B]">
                    Starting Service Total
                  </p>

                  <p className="mt-1 font-display text-5xl font-extrabold text-[#CF1235]">
                    ${batteryInstallationPromo.total}
                  </p>
                </div>

                <p className="mt-3 text-sm font-bold text-[#0B1D35]">
                  Battery sold separately.
                </p>

              </div>
            </div>

            <p className="mb-6 mt-4 text-xs leading-relaxed text-[#DCE5F0]">
              Qualifying battery purchase through GA5 required.
              The standard $25 mobile service fee applies.
              Additional travel or nonstandard installation
              charges may apply.
            </p>

            <div className="mt-auto flex flex-col gap-3">

              <Link
                href="/shop/batteries#battery-request"
                className="flex min-h-14 w-full items-center justify-center rounded-lg bg-[#CF1235] px-6 py-4 text-center text-base font-extrabold text-white transition-colors hover:bg-[#B91030]"
              >
                REDEEM BATTERY OFFER
              </Link>

              <Link
                href="/availability"
                className="flex min-h-12 w-full items-center justify-center rounded-lg border-2 border-white/60 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Check Installation Availability
              </Link>

            </div>
          </div>
        </article>

        {/* MANUFACTURER REBATES */}

        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-lg">

          <div className="bg-[#0B1D35] px-5 py-4 text-center">
            <p className="text-sm font-black uppercase tracking-widest text-white">
              SHOP SMART. SAVE MORE.
            </p>
          </div>

          <div className="flex aspect-[16/9] flex-col items-center justify-center bg-[#CF1235] px-6 py-8 text-center text-white">

            <p className="text-sm font-black uppercase tracking-widest text-white">
              More Ways to Save
            </p>

            <p className="mt-4 font-display text-4xl font-extrabold uppercase leading-tight text-white sm:text-5xl">
              Manufacturer
              <br />
              Rebates & Offers
            </p>

            <div className="mt-5 rounded-lg bg-[#0B1D35] px-5 py-3">

              <p className="text-sm font-extrabold uppercase text-white sm:text-base">
                FREE NATIONWIDE TIRE SHIPPING
              </p>

            </div>

          </div>

          <div className="flex flex-1 flex-col p-6 sm:p-8">

            <p className="text-sm font-black uppercase tracking-widest text-[#CF1235]">
              Tire Savings
            </p>

            <h3 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight text-[#0B1D35] sm:text-4xl">
              Save on Your Next Set of Tires
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#34465B]">
              {pricingCopy.tireOffersBody}
            </p>

            <div className="mt-6 rounded-xl border-l-4 border-[#CF1235] bg-[#E3EAF2] p-5">

              <h4 className="text-lg font-extrabold text-[#0B1D35]">
                Explore Available Savings
              </h4>

              <ul className="mt-4 space-y-4 text-sm font-medium leading-relaxed text-[#0B1D35]">

                <li className="flex items-start gap-3">
                  <span className="font-black text-[#CF1235]">✓</span>
                  Manufacturer tire rebates
                </li>

                <li className="flex items-start gap-3">
                  <span className="font-black text-[#CF1235]">✓</span>
                  Seasonal promotional offers
                </li>

                <li className="flex items-start gap-3">
                  <span className="font-black text-[#CF1235]">✓</span>
                  Savings on qualifying tire purchases
                </li>

                <li className="flex items-start gap-3">
                  <span className="font-black text-[#CF1235]">✓</span>
                  Free nationwide tire shipping
                </li>

              </ul>

            </div>

            <p className="mb-6 mt-4 text-xs leading-relaxed text-[#34465B]">
              Offers are subject to manufacturer terms,
              qualifying products, purchase requirements
              and expiration dates. Installation charges
              are separate unless otherwise stated.
            </p>

            <div className="mt-auto flex flex-col gap-3">

              <Link
                href="/deals"
                className="flex min-h-14 w-full items-center justify-center rounded-lg bg-[#CF1235] px-6 py-4 text-center text-base font-extrabold text-white transition-colors hover:bg-[#B91030]"
              >
                VIEW CURRENT OFFERS
              </Link>

              <Link
                href="/shop/tires"
                className="flex min-h-12 w-full items-center justify-center rounded-lg bg-[#0B1D35] px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#203B5B]"
              >
                Shop Tires Online
              </Link>

            </div>

          </div>
        </article>

      </div>
    </Section>
  );
}
