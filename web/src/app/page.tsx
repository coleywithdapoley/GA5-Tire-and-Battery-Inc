import Image from "next/image";
import Link from "next/link";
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
      {/* EXISTING HOMEPAGE HERO */}

      <HeroSection />

      {/* EXISTING HOMEPAGE FEATURES */}

      <section className="px-4 pb-6 sm:px-6 sm:pb-10 lg:px-8">

        <div className="mx-auto max-w-6xl rounded-2xl border border-primary/10 bg-white shadow-sm">

          <HomeTrustBar />

          <HomeServicesStrip />

          <HomeBrandRow />

        </div>

      </section>

      {/* EXISTING TIRE SEARCH AND SHOPPING INFORMATION */}

      <HomeTireSearch />

      <HomeHowItWorks />

      {/* EMPLOYMENT AND INSTALLER OPPORTUNITIES */}

      <section className="bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        <div
          style={{
            backgroundColor: "#0B1F3A",
            color: "#FFFFFF",
          }}
          className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border-b-4 border-accent shadow-lg md:grid-cols-[1.2fr_1fr]"
        >

          {/* RECRUITMENT MESSAGE */}

          <div className="flex flex-col justify-center p-6 sm:p-9">

            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-white/80">
              Employment & Partnerships
            </p>

            <div className="mt-3 h-1 w-14 rounded-full bg-accent" />

            <h2 className="mt-4 font-display text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              Grow With GA5
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
              Interested in working directly for GA5
              or becoming an independent installation
              partner? Explore current and future
              opportunities as we continue to develop
              our automotive service network.
            </p>

            <div className="mt-6">

              <Link
                href="/partners"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-6 py-3 text-center text-sm font-extrabold text-white transition hover:brightness-90 sm:w-auto"
              >
                Explore Installer Opportunities →
              </Link>

            </div>

          </div>

          {/* INSTALLER PHOTOGRAPH */}

          <div className="relative min-h-[200px] overflow-hidden sm:min-h-[260px]">

            <Image
              src="/images/partners-hero.png"
              alt="Automotive professionals discussing installation and business opportunities"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />

          </div>

        </div>

      </section>

    </>
  );
}
