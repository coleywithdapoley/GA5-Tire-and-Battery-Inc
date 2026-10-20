import Image from "next/image";
import type { Service } from "@/content/services";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm">
      <div className="relative aspect-[16/10] bg-surface-muted">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-primary">{service.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {service.description}
        </p>
        <p className="mt-4 border-t border-primary/10 pt-4 text-sm font-medium text-primary">
          <span className="text-accent">Why it matters: </span>
          {service.benefit}
        </p>
      </div>
    </article>
  );
}
