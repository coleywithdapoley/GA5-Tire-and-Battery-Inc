import { PageCTA } from "@/components/sections/PageCTA";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesReassurance } from "@/components/sections/services/ServicesReassurance";
import { ServiceCategoryBlock } from "@/components/sections/services/ServiceCategoryBlock";
import { serviceCategories } from "@/content/services";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.services.title,
  description: pageSeo.services.description,
  path: pageSeo.services.path,
  keywords: [...pageSeo.services.keywords],
});

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      {serviceCategories.map((category, index) => (
        <ServiceCategoryBlock
          key={category.id}
          category={category}
          muted={index % 2 === 1}
        />
      ))}
      <ServicesReassurance />
      <PageCTA
        title="Ready to schedule service?"
        subtitle="Tell us what you need — new tires, a battery check, or a rotation before a road trip. We will help you book the right visit."
        showContactLink
      />
    </>
  );
}
