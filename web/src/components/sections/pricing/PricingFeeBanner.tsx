import { pricingCopy } from "@/content/pricing";
import { Section } from "@/components/ui/Section";

export function PricingFeeBanner() {
  return (
    <Section className="py-0 sm:py-0">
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
