import Link from "next/link";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
export function HomeTireSearch() {
  return (
    <section className="bg-primary/[0.04] py-8 sm:py-10">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl lg:max-w-none">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
          Shop Tires
        </p>
        <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          Find the Right Tires for Your Vehicle
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
  Search by vehicle or tire size. Compare top brands, current prices, available inventory, and manufacturer rebates.
</p>
        <div className="mt-6">
          <TireSearchWidget />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-accent px-4 py-3 text-white">
        <p>
  <span className="block text-sm font-bold">Tire Deals & Rebates</span>
  <span className="text-xs text-white/90">Save more with current manufacturer rebates and special offers.</span>
</p>
<Link href="/deals" className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-bold text-accent">
  View Current Offers
</Link>
        </div>
        </div>
      </div>
    </section>
  );
}
