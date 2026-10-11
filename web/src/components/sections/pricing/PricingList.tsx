import { pricingItems } from "@/content/pricing";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { Section } from "@/components/ui/Section";

export function PricingList() {
  return (
    <Section className="py-12 sm:py-14">
      <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        Common service prices
      </h2>
      <p className="mt-2 max-w-xl text-base text-muted">
        Plus the mobile service fee when we come to you.
      </p>

      <ul className="mt-8 divide-y divide-primary/10 rounded-xl border border-primary/10 bg-white">
        {pricingItems.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-4 px-4 py-4 sm:px-6 sm:py-5"
          >
            <ServiceIcon
              icon={item.icon}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white"
            />
            <div className="min-w-0 flex-1">
              <p className="text-base font-semibold text-primary">{item.name}</p>
              <p className="mt-0.5 text-sm text-muted">{item.note}</p>
            </div>
            <p className="shrink-0 text-lg font-bold text-primary">{item.price}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
