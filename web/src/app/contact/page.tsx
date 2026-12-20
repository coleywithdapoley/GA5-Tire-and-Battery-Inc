import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { ContactMap } from "@/components/sections/contact/ContactMap";
import { ContactMessageForm } from "@/components/sections/contact/ContactMessageForm";
import { ServiceAreaSection } from "@/components/sections/contact/ServiceAreaSection";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Service Area & Contact",
  description: pageSeo.contact.description,
  path: pageSeo.contact.path,
  keywords: [...pageSeo.contact.keywords],
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ServiceAreaSection />
      <ContactMap />
      <ContactInfo />

      <Section className="py-8 sm:py-10">
        <div className="mx-auto max-w-lg rounded-xl border border-primary/10 bg-white/95 p-5 text-center shadow-sm sm:p-8">
          <h2 className="font-display text-xl font-extrabold uppercase text-primary sm:text-2xl">
            Need service in this area?
          </h2>
          <p className="mt-2 text-sm text-muted">
            Start a request or call — we come to you across {site.locationLabel}.
          </p>
          <div className="mt-4 flex flex-row flex-wrap justify-center gap-2 sm:mt-5 sm:gap-2.5">
            <Button href="/availability">Check Your Area</Button>
            <Button href="/request" variant="secondary">
              {site.ctas.requestService}
            </Button>
            <Button href={site.phoneHref} variant="secondary">
              Call {site.phone}
            </Button>
          </div>
        </div>
      </Section>

      <ContactMessageForm />
    </>
  );
}
