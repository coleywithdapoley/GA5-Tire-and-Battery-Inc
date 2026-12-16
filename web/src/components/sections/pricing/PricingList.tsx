import Link from "next/link";
import {
  mountBalanceTiers,
  pricingCopy,
  pricingItems,
} from "@/content/pricing";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { requestHref } from "@/lib/requestLinks";
import { Section } from "@/components/ui/Section";

export function PricingList() {
  return (
    <>
      <Section className="py-8 sm:py-12">
        <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          Common Service Prices
        </h2>
        <p className="mt-1.5 max-w-xl text-sm text-muted sm:text-base">
          The price on the right is what it costs for us to come out. The{" "}
          {pricingCopy.feeAmount} road service charge is already included. Tap a
          row to request that service.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary">
          {pricingCopy.partsNote}{" "}
          <Link href="/shop/tires" className="font-bold text-accent hover:underline">
            Shop Tires
          </Link>
          {" · "}
          <Link
            href="/shop/batteries"
            className="font-bold text-accent hover:underline"
          >
            Shop Batteries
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
                  <p className="mt-1 text-xs leading-snug text-primary/80 sm:text-sm">
                    {item.priceDetail}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-display text-base font-extrabold text-accent sm:text-lg">
                    {item.comeOut}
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

      <Section className="pt-0 pb-8 sm:pb-12">
        <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          {pricingCopy.mountTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {pricingCopy.mountIntro}
        </p>
        <ul className="mt-5 divide-y divide-primary/10 overflow-hidden rounded-xl border border-primary/10 bg-white/90 shadow-sm sm:mt-8">
          {mountBalanceTiers.map((tier) => (
            <li
              key={tier.id}
              className="flex items-center gap-3 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white sm:h-11 sm:w-11 sm:text-sm">
                {tier.classLabel.replace("Class ", "")}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-primary sm:text-base">
                  {tier.classLabel}: {tier.name}
                </p>
                <p className="mt-0.5 text-xs text-muted sm:text-sm">{tier.example}</p>
              </div>
              <p className="shrink-0 font-display text-base font-extrabold text-accent sm:text-lg">
                {tier.price}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-primary">
          These are per-tire labor prices. They do not include the{" "}
          {pricingCopy.feeAmount} road service charge. Add that charge once per
          visit when Free Installation In The Box does not apply.
        </p>
        <p className="mt-3">
          <Link
            href={requestHref("mount-balance")}
            className="text-sm font-bold text-accent hover:underline"
          >
            Request Mount · Balance · Install →
          </Link>
        </p>
      </Section>
    </>
  );
}
