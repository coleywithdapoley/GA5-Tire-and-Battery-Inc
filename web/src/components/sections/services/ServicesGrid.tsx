import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";
import { FadeIn } from "@/components/motion/FadeIn";
import { requestHref } from "@/lib/requestLinks";
import { Section } from "@/components/ui/Section";

type ServicesGridProps = {
  services: Service[];
};

export function ServicesGrid({ services }: ServicesGridProps) {
  return (
    <Section className="pt-4 sm:pt-6">
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
        {services.map((service, index) => (
          <li key={service.id}>
            <FadeIn delay={Math.min(index * 0.04, 0.28)} y={12}>
              <Link
                href={requestHref(service.id)}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-primary/10 bg-white/90 shadow-sm transition-colors hover:border-accent/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-2.5 sm:p-4">
                  <div className="flex items-start justify-between gap-1.5">
                    <h2 className="font-display text-sm font-bold uppercase leading-snug tracking-wide text-primary sm:text-base">
                      {service.name}
                    </h2>
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white sm:h-8 sm:w-8 sm:text-sm"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                  <p className="mt-1.5 hidden flex-1 text-sm leading-relaxed text-muted sm:block">
                    {service.description}
                  </p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-wide text-accent sm:text-xs">
                    Request this
                  </p>
                </div>
              </Link>
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  );
}
