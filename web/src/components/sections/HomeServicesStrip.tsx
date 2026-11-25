import Image from "next/image";
import Link from "next/link";
import { homeServiceIcons, site } from "@/content/site";
import { FadeIn } from "@/components/motion/FadeIn";
import { requestHref } from "@/lib/requestLinks";
import { Section } from "@/components/ui/Section";

export function HomeServicesStrip() {
  return (
    <Section className="py-8 sm:py-12">
      <FadeIn>
        <div className="flex flex-col gap-2 border-b border-primary/10 pb-5 sm:flex-row sm:items-end sm:justify-between sm:pb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              Shop and roadside
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
              Start here
            </h2>
            <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted">
              Order tires or batteries with mobile installation, or tap a roadside job.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm font-bold text-accent transition-colors hover:text-accent-dark"
          >
            {site.ctas.viewServices}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </FadeIn>

      <ul className="mt-5 grid gap-2 sm:grid-cols-3">
        <li>
          <Link
            href="/shop/tires"
            className="flex min-h-12 items-center justify-center rounded-lg bg-accent px-4 text-sm font-bold text-white hover:bg-accent-dark"
          >
            {site.ctas.shopTires}
          </Link>
        </li>
        <li>
          <Link
            href="/shop/batteries"
            className="flex min-h-12 items-center justify-center rounded-lg border border-primary/20 bg-white px-4 text-sm font-bold text-primary hover:bg-surface-muted"
          >
            {site.ctas.shopBatteries}
          </Link>
        </li>
        <li>
          <Link
            href="/request"
            className="flex min-h-12 items-center justify-center rounded-lg border border-primary/20 bg-white px-4 text-sm font-bold text-primary hover:bg-surface-muted"
          >
            {site.ctas.roadsideHelp}
          </Link>
        </li>
      </ul>

      <ul className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
        {homeServiceIcons.map((item, index) => (
          <li key={item.id}>
            <FadeIn delay={Math.min(index * 0.05, 0.25)} y={12}>
              <Link
                href={
                  item.id === "tires"
                    ? "/shop/tires"
                    : item.id === "batteries"
                      ? "/shop/batteries"
                      : requestHref(item.requestServiceId)
                }
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-primary/10 bg-white/90 shadow-sm transition-colors hover:border-accent/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 33vw, (max-width: 1024px) 33vw, 16vw"
                  />
                </div>
                <div className="px-1.5 py-2 text-center sm:px-2 sm:py-2.5">
                  <span className="block font-display text-[11px] font-bold uppercase leading-tight text-primary sm:text-sm">
                    {item.label}
                  </span>
                  <span className="mt-0.5 hidden text-[10px] leading-snug text-muted sm:block">
                    {item.detail}
                  </span>
                </div>
              </Link>
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  );
}
