import Link from "next/link";
import { pricingCopy } from "@/content/pricing";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function PricingFeeBanner() {
  return (
    <Section className="space-y-4 py-0 sm:py-0">
      <div className="rounded-xl border border-primary/10 bg-white px-4 py-5 text-center shadow-sm sm:px-10 sm:py-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
          The Box Promo
        </p>
        <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-primary sm:mt-2 sm:text-4xl">
          {pricingCopy.boxPromoTitle}
        </p>
        <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-muted sm:mt-3 sm:text-base">
          {pricingCopy.boxPromoBody}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-xs font-semibold leading-relaxed text-primary sm:text-sm">
          Inside The Box: {site.serviceAreaCitiesPlain}.
        </p>
      </div>
      <div className="rounded-xl border border-primary/10 bg-white px-4 py-5 text-center shadow-sm sm:px-10 sm:py-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
          {pricingCopy.tireOffersEyebrow}
        </p>
        <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-primary sm:mt-2 sm:text-4xl">
          {pricingCopy.tireOffersTitle}
        </p>
        <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-muted sm:mt-3 sm:text-base">
          {pricingCopy.tireOffersBody}
        </p>
        <p className="mt-4">
          <Link href="/deals" className="text-sm font-bold text-accent hover:underline">
            Open the tire search
          </Link>
        </p>
      </div>
      <div className="rounded-xl bg-accent px-4 py-5 text-center text-white shadow-md sm:px-10 sm:py-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 sm:text-xs">
          {pricingCopy.feeLabel}
        </p>
        <p className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:mt-2 sm:text-5xl">
          {pricingCopy.feeAmount}
        </p>
        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-white sm:mt-3 sm:text-base">
          {pricingCopy.feeNote}
        </p>
      </div>
    </Section>
  );
}
