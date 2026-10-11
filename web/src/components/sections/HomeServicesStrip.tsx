import Link from "next/link";
import { homeServiceIcons, site } from "@/content/site";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { Section } from "@/components/ui/Section";

export function HomeServicesStrip() {
  return (
    <Section className="py-14 sm:py-16">
      <div className="flex flex-col gap-3 border-b border-primary/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Mobile roadside
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            What we handle
          </h2>
          <p className="mt-2 max-w-lg text-base leading-relaxed text-muted">
            Common jobs our truck is equipped for — at your location.
          </p>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent-dark"
        >
          {site.ctas.viewServices}
          <span aria-hidden>→</span>
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {homeServiceIcons.map((item) => (
          <li key={item.id}>
            <Link
              href="/services"
              className="group flex h-full flex-col items-center rounded-xl border border-primary/10 bg-surface-muted/60 px-3 py-6 text-center transition-colors hover:border-accent/30 hover:bg-white"
            >
              <ServiceIcon
                icon={item.icon}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white transition-colors group-hover:bg-accent"
              />
              <span className="mt-4 text-sm font-semibold text-primary">
                {item.label}
              </span>
              <span className="mt-1 text-xs leading-snug text-muted">
                {item.detail}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
