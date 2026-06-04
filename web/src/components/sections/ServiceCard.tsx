import type { Service } from "@/content/services";
import { ServiceIcon } from "@/components/sections/ServiceIcon";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="rounded-xl border border-primary/10 bg-white p-6 shadow-sm">
      <ServiceIcon icon={service.icon} />
      <h3 className="mt-4 text-lg font-semibold text-primary">{service.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {service.description}
      </p>
      <p className="mt-4 border-t border-primary/10 pt-4 text-sm font-medium text-primary">
        <span className="text-accent">Why it matters: </span>
        {service.benefit}
      </p>
    </article>
  );
}
