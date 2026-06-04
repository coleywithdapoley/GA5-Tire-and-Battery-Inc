import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { ContactMap } from "@/components/sections/contact/ContactMap";
import { ContactMessageForm } from "@/components/sections/contact/ContactMessageForm";
import { ContactTrust } from "@/components/sections/contact/ContactTrust";
import { PageCTA } from "@/components/sections/PageCTA";
import { contactCopy } from "@/content/contact";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.contact.title,
  description: pageSeo.contact.description,
  path: pageSeo.contact.path,
  keywords: [...pageSeo.contact.keywords],
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ContactMap />
      <ContactTrust />
      <ContactMessageForm />
      <PageCTA
        layout="panel"
        tone="primary"
        title={contactCopy.ctaTitle}
        subtitle={contactCopy.ctaSubtitle}
      />
    </>
  );
}
