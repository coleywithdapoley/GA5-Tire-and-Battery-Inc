import { HeroSection } from "@/components/sections/HeroSection";
import { HomeBrandRow } from "@/components/sections/HomeBrandRow";
import { HomeHowItWorks } from "@/components/sections/HomeHowItWorks";
import { HomeServicesStrip } from "@/components/sections/HomeServicesStrip";
import { HomeTireSearch } from "@/components/sections/HomeTireSearch";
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
      <HomeBrandRow />
      <HomeTireSearch />
      <HomeHowItWorks />
    </>
  );
}
