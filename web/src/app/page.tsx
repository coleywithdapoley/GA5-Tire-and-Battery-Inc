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
      <section className="px-4 pb-6 sm:px-6 sm:pb-10 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-2xl border border-primary/10 bg-white shadow-sm">
          <HomeTrustBar />
          <HomeServicesStrip />
          <HomeBrandRow />
        </div>
      </section>
      <HomeTireSearch />
      <HomeHowItWorks />
    </>
  );
}
