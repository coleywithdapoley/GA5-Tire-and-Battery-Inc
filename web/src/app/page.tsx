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

      {/* BATTERY COUPON REDEMPTION BANNER */}

      <section className="bg-white px-4 py-5 sm:px-6 sm:py-8 lg:px-8">

        <div
          style={{
            backgroundColor: "#0B1F3A",
            color: "#FFFFFF",
            borderBottom: "5px solid #CF1235",
          }}
          className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl shadow-lg md:grid-cols-[1.4fr_1fr]"
        >

          <div className="flex flex-col justify-center p-6 sm:p-9">

            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-300">
              GA5 Special Offer
            </p>

            <h2 className="mt-3 text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
              Free Battery
              <span className="block text-red-400">
                Installation
              </span>
            </h2>

            <p className="mt-4 text-lg font-bold text-white">
              Received a coupon in the mail?
            </p>

            <p className="mt-2 max-w-xl text-base leading-relaxed text-white/90">
              Purchase a qualifying automotive battery
              from GA5 and receive free mobile battery
              installation in eligible Metro Detroit
              service areas.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <Link
                href="/shop/batteries#battery-request"
                style={{ backgroundColor: "#CF1235" }}
                className="inline-flex min-h-[54px] w-full items-center justify-center rounded-lg px-7 py-4 text-center text-base font-extrabold text-white transition hover:brightness-90 sm:w-auto"
              >
                Redeem My Coupon →
              </Link>

              <Link
                href="/availability"
                className="inline-flex min-h-[54px] w-full items-center justify-center rounded-lg border-2 border-white px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Check Your Area
              </Link>

            </div>

            <p className="mt-5 max-w-xl text-xs leading-relaxed text-white/80">
              Qualifying GA5 battery purchase required.
              $25 mobile service fee applies.
              Additional travel charges may apply outside
              the standard service area. Subject to vehicle
              compatibility and appointment availability.
            </p>

          </div>

          <div className="relative min-h-[210px] overflow-hidden sm:min-h-[280px] md:min-h-full">

            <Image
              src="/images/Interstate Battery in Professional Garage.png"
              alt="Interstate automotive battery available through GA5 Tire and Battery"
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
              className="object-cover"
            />

          </div>

        </div>

      </section>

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
