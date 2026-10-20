import { HeroSection } from "@/components/sections/HeroSection";
import { HomeBrandStrip } from "@/components/sections/HomeBrandStrip";
import { HomeHowItWorks } from "@/components/sections/HomeHowItWorks";
import { HomeServicesStrip } from "@/components/sections/HomeServicesStrip";
import { HomeTrustBar } from "@/components/sections/HomeTrustBar";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  description: pageSeo.home.description,
  path: pageSeo.home.path,
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HomeTrustBar />
      <HomeServicesStrip />
      <HomeBrandStrip />
      <HomeHowItWorks />
    </>
  );
}
