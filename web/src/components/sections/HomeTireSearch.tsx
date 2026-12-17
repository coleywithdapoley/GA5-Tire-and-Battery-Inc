import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
import { Section } from "@/components/ui/Section";

export function HomeTireSearch() {
  return (
    <Section className="py-8 sm:py-12" muted>
      <div className="mx-auto max-w-4xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
          Tire search
        </p>
        <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          Find your tires
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Search by vehicle or tire size. Live price, stock, and manufacturer
          rebates come from this search.
        </p>
        <div className="mt-6">
          <TireSearchWidget />
        </div>
      </div>
    </Section>
  );
}
