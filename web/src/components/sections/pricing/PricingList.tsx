import Link from "next/link";
import { pricingCopy, pricingItems } from "@/content/pricing";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { requestHref } from "@/lib/requestLinks";
import { Section } from "@/components/ui/Section";

export function PricingList() {
  return (
    <Section className="py-8 sm:py-12">
      <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
        Common service prices
      </h2>
      <p className="mt-1.5 max-w-xl text-sm text-muted sm:text-base">
        Plus the mobile service fee when we come to you. Tap a row to request
        that service.
      </p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary">
        {pricingCopy.partsNote}{" "}
        <Link href="/shop/tires" className="font-bold text-accent hover:underline">
          Shop tires
        </Link>
        {" · "}
        <Link
          href="/shop/batteries"
          className="font-bold text-accent hover:underline"
        >
          Shop batteries
        </Link>
      </p>

      <ul className="mt-5 divide-y divide-primary/10 overflow-hidden rounded-xl border border-primary/10 bg-white/90 shadow-sm sm:mt-8">
        {pricingItems.map((item) => (
          <li key={item.id}>
            <Link
              href={requestHref(item.requestServiceId)}
              className="flex items-center gap-3 px-3 py-3 transition-colors hover:bg-surface-muted/80 sm:gap-4 sm:px-6 sm:py-4"
            >
              <ServiceIcon
                icon={item.icon}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white sm:h-11 sm:w-11"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-primary sm:text-base">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-muted sm:text-sm">{item.note}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-display text-base font-extrabold text-accent sm:text-lg">
                  {item.price}
                </p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-primary/60">
                  Request →
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
