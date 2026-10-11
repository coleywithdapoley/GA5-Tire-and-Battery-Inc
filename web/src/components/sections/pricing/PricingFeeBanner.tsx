import { pricingCopy } from "@/content/pricing";
import { Section } from "@/components/ui/Section";

export function PricingFeeBanner() {
  return (
    <Section className="py-0 sm:py-0">
      <div className="rounded-2xl bg-accent px-6 py-8 text-center text-white sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
          {pricingCopy.feeLabel}
        </p>
        <p className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          {pricingCopy.feeAmount}
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white sm:text-base">
          {pricingCopy.feeNote}
        </p>
      </div>
    </Section>
  );
}
