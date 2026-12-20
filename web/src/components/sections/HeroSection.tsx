"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function HeroSection() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#10243d] text-white">

      <Image
        src="/images/hero-shop-tires-batteries.jpg"
        alt="Tire and Interstate Batteries battery in front of the Detroit skyline"
        fill
        sizes="100vw"
        className="object-cover object-[80%_center] lg:object-right"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#071a30]/95 via-[#071a30]/60 to-[#071a30]/20 lg:from-[#071a30]/85 lg:via-[#071a30]/30 lg:to-transparent" />

      <div className="relative z-10 flex min-h-[380px] w-full items-center px-6 py-10 sm:min-h-[420px] md:px-10 lg:min-h-[460px] lg:px-[6%]">

        <Stagger
          className="flex max-w-xl flex-col lg:max-w-2xl"
          stagger={0.11}
          delayChildren={0.08}
        >

          <StaggerItem>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white lg:text-sm">
              Your Online Tire &amp; Battery Retailer
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Shop Tires &amp; Batteries Online
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-white sm:text-base lg:text-lg">
              <strong>Shop online. Skip the tire shop.</strong>{" "}
              Enjoy nationwide tire delivery straight to your door,
              with convenient mobile installation in select areas.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-7 flex flex-wrap items-center gap-3 lg:gap-4 [&>a]:min-h-[48px] [&>a]:px-6 [&>a]:text-base lg:[&>a]:min-h-[60px] lg:[&>a]:min-w-[180px] lg:[&>a]:px-8 lg:[&>a]:text-lg">

              <Button href="/shop/tires">
                {site.ctas.shopTires}
              </Button>

              <Button
                href="/shop/batteries"
                variant="secondary"
              >
                {site.ctas.shopBatteries}
              </Button>

            </div>

            <p className="mt-5 text-sm lg:text-base">
              <Link
                href="/availability"
                className="font-bold text-white hover:underline"
              >
                Check Installation Availability
              </Link>
            </p>
          </StaggerItem>

        </Stagger>
      </div>
    </section>
  );
}
