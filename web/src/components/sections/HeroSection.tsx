"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white text-primary">
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-16">
        <Stagger className="flex flex-col" stagger={0.11} delayChildren={0.08}>
          <StaggerItem>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
              Your Online Tire & Battery Retailer
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className="mt-2 max-w-xl font-display text-[1.45rem] font-extrabold uppercase leading-[0.95] tracking-tight text-primary sm:mt-3 sm:text-5xl lg:text-6xl">
              Shop Tires & Batteries Online
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
             
             <strong>Shop online. Skip the tire shop.</strong> Enjoy nationwide tire delivery straight to your door, with convenient mobile installation in select areas.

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
              <Link href="/availability" className="font-bold text-accent hover:underline">
                Check Installation Availability
              </Link>
            </p>
          </StaggerItem>
        </Stagger>

        <div className="overflow-hidden rounded-xl border border-primary/10 bg-primary shadow-sm">
          <Image
            src="/images/hero-shop-tires-batteries.jpg"
            alt="Tire and Interstate Batteries battery in front of the Detroit skyline"
            width={1179}
            height={391}
            className="h-auto w-full"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
