import Link from "next/link";
import type { Service } from "@/content/services";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { Section } from "@/components/ui/Section";

type ServicesGridProps = {
  services: Service[];
};

export function ServicesGrid({ services }: ServicesGridProps) {
  return (
    <Section className="pt-4 sm:pt-6">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <li key={service.id}>
            <Link
              href="/request"
              className="group flex h-full flex-col rounded-xl border border-primary/10 bg-white p-5 transition-colors hover:border-accent/40 hover:bg-surface-muted/50"
            >
              <div className="flex items-start justify-between gap-3">
                <ServiceIcon
                  icon={service.icon}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white transition-colors group-hover:bg-accent"
                />
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white"
                  aria-hidden
                >
                  →
                </span>
              </div>
              <h2 className="mt-4 text-base font-semibold text-primary">
                {service.name}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
