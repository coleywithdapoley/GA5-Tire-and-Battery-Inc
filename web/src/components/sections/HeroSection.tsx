"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white text-primary">
      <div className="relative mx-auto grid max-w-6xl items-center gap-5 px-4 py-6 sm:gap-8 sm:px-6 sm:py-14 lg:grid-cols-2 lg:px-8 lg:py-16">
        <Stagger className="flex flex-col" stagger={0.11} delayChildren={0.08}>
          <StaggerItem>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
              Tires and batteries
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className="mt-2 max-w-xl font-display text-[1.45rem] font-extrabold uppercase leading-[0.95] tracking-tight text-primary sm:mt-3 sm:text-5xl lg:text-6xl">
              Shop tires and batteries online
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Shop tires online for delivery to your door. Mobile installation
              is available in select areas. Explore Interstate Batteries.
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="mt-4 flex flex-row flex-wrap items-center gap-2 sm:mt-7 sm:gap-2.5">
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
            <p className="mt-4 text-sm text-primary">
              <Link href="/contact" className="font-bold text-accent hover:underline">
                Check installation area
              </Link>
            </p>
          </StaggerItem>
        </Stagger>

        <div className="grid grid-cols-2 gap-3 lg:items-stretch lg:gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-primary/10 shadow-sm lg:aspect-[4/3]">
            <Image
              src="/images/service-tire-change-branded.jpg"
              alt="Tire ready for mobile installation"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 25vw"
              priority
            />
          </div>
          <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-xl border border-primary/10 shadow-sm lg:mt-0 lg:aspect-[4/3]">
            <Image
              src="/images/service-batteries-branded.jpg"
              alt="Car battery for mobile installation"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 25vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
