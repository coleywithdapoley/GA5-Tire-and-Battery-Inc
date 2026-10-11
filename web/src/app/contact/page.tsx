import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { ContactMap } from "@/components/sections/contact/ContactMap";
import { ContactMessageForm } from "@/components/sections/contact/ContactMessageForm";
import { ServiceAreaSection } from "@/components/sections/contact/ServiceAreaSection";
import { PayPalButton } from "@/components/ui/PayPalButton";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { createPageMetadata, pageSeo } from "@/lib/seo";
import Link from "next/link";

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
      <ContactMessageForm />
      <Section className="pb-16 pt-0">
        <div className="mx-auto flex max-w-sm flex-col items-center gap-4 text-center">
          <p className="text-base text-muted">
            Need service now?{" "}
            <Link href="/request" className="font-semibold text-accent hover:underline">
              {site.ctas.requestService}
            </Link>
            {" · "}
            <a href={site.phoneHref} className="font-semibold text-primary hover:underline">
              {site.phone}
            </a>
          </p>
          <PayPalButton className="w-full items-center" />
        </div>
      </Section>
    </>
  );
}
