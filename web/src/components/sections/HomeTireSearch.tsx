import Image from "next/image";
import Link from "next/link";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";

export function HomeTireSearch() {
  return (
    <section className="bg-[#10243d] py-10 text-white lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10">

        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-400">
              Shop Tires Online
            </p>

            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
              Find the Right Tires for Your Vehicle
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/90 lg:text-lg">
              Search by vehicle or tire size. Compare leading brands,
              current prices, available inventory and manufacturer rebates.
            </p>

            <div className="relative mt-6 hidden h-[280px] overflow-hidden rounded-xl lg:block">
              <Image
                src="/images/hero-shop-tires-batteries.jpg"
                alt="Automotive tires and battery"
                fill
                sizes="50vw"
                className="object-cover object-right"
              />
            </div>

            <div className="mt-6 hidden space-y-3 text-base font-semibold lg:block">
              <p>✓ Shop leading tire brands</p>
              <p>✓ Nationwide tire shipping</p>
              <p>✓ Mobile installation in select areas</p>
              <p>✓ Current manufacturer rebates and offers</p>
            </div>
          </div>

          <div className="min-w-0 w-full rounded-2xl bg-white p-2 text-[#10243d] shadow-xl sm:p-4 lg:p-6">
            <TireSearchWidget />
          </div>

        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-xl bg-accent px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between lg:mt-10 lg:px-8">

          <div>
            <h3 className="text-xl font-bold lg:text-2xl">
              Tire Deals &amp; Rebates
            </h3>

            <p className="mt-2 text-sm text-white/90 lg:text-base">
              Save more with current manufacturer rebates and special offers.
            </p>
          </div>

          <Link
            href="/deals"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full bg-white px-7 py-3 text-base font-bold text-accent lg:min-h-[54px] lg:text-lg"
          >
            View Current Offers
          </Link>

        </div>

      </div>
    </section>
  );
}
