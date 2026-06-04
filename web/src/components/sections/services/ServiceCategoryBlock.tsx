import type { ServiceCategory } from "@/content/services";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/sections/ServiceCard";

type ServiceCategoryBlockProps = {
  category: ServiceCategory;
  muted?: boolean;
};

export function ServiceCategoryBlock({
  category,
  muted = false,
}: ServiceCategoryBlockProps) {
  return (
    <Section muted={muted} id={category.id}>
      <SectionHeader title={category.title} subtitle={category.subtitle} />
      <div className="grid gap-6 sm:grid-cols-2">
        {category.services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </Section>
  );
}
