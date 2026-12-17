"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white text-primary">
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:px-8 lg:py-16">
        <Stagger className="flex flex-col" stagger={0.11} delayChildren={0.08}>
          <StaggerItem>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
              Tires and batteries
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className="mt-3 max-w-xl font-display text-[1.85rem] font-extrabold uppercase leading-[0.95] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Shop tires and batteries online
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Shop tires online for delivery. Mobile installation is available
              in select areas. Battery installation is free in The Box when you
              buy the battery from GA5.
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href="/shop/tires" className="w-full sm:w-auto">
                {site.ctas.shopTires}
              </Button>
              <Button
                href="/shop/batteries"
                variant="secondary"
                className="w-full sm:w-auto"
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

        <div className="grid grid-cols-2 gap-3">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-primary/10 shadow-sm">
            <Image
              src="/images/service-tire-change-branded.jpg"
              alt="Tire ready for mobile installation"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 25vw"
              priority
            />
          </div>
          <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-xl border border-primary/10 shadow-sm">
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
