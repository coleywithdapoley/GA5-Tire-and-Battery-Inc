import Link from "next/link";
import { featuredServices } from "@/content/services";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/sections/ServiceCard";

export function ServiceHighlights() {
  return (
    <Section id="services">
      <SectionHeader
        title="Mobile Tire & Battery Installation"
        subtitle="Enjoy convenient mobile tire and battery installation at your home or workplace in select areas throughout Metro Detroit."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {featuredServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
      <p className="mt-8 text-center">
        <Link
          href="/services"
          className="text-sm font-semibold text-accent hover:underline"
        >
          Explore Installation Services →
        </Link>
      </p>
    </Section>
  );
}
