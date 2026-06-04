import { ContactPreview } from "@/components/sections/ContactPreview";
import { FitmentPlaceholder } from "@/components/sections/FitmentPlaceholder";
import { HeroSection } from "@/components/sections/HeroSection";
import { PageCTA } from "@/components/sections/PageCTA";
import { RequestSection } from "@/components/sections/RequestSection";
import { ServiceHighlights } from "@/components/sections/ServiceHighlights";
import { TrustSection } from "@/components/sections/TrustSection";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  description: pageSeo.home.description,
  path: pageSeo.home.path,
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceHighlights />
      <TrustSection />
      <RequestSection />
      <FitmentPlaceholder />
      <ContactPreview />
      <PageCTA
        title="Need tires or a battery this week?"
        subtitle="Request service with your vehicle details, or call our Duluth shop — we will confirm your visit and answer questions before you drive in."
        showContactLink
      />
    </>
  );
}
