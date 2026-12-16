"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

export function HeroSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-white text-primary">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(105deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.88) 42%, rgba(255,255,255,0.55) 100%), url('/images/ga5-hero-truck-branded.jpg')",
        }}
        aria-hidden
        initial={reduced ? false : { scale: 1.08 }}
        animate={reduced ? undefined : { scale: 1 }}
        transition={{ duration: 10, ease: [0.16, 1, 0.3, 1] }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/30"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-6xl flex-col justify-end px-4 pb-8 pt-14 sm:min-h-[58vh] sm:px-6 sm:pb-12 sm:pt-16 lg:px-8 lg:pb-14">
        <Stagger className="flex flex-col" stagger={0.11} delayChildren={0.12}>
          <StaggerItem>
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-primary/80 sm:text-xs">
              <span
                className="inline-block h-2 w-2 rounded-full bg-accent"
                aria-hidden
              />
              {site.locationLabel}
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-primary/80">
              The Box includes {site.serviceAreaCitiesPlain}.
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-3 max-w-3xl font-display text-[1.85rem] font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="block text-primary">Shop tires</span>
              <span className="block text-accent italic">&amp; batteries</span>
              <span className="block text-primary">We install them where you are</span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-4 inline-flex max-w-fit items-center rounded bg-accent px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-white sm:px-4 sm:py-2 sm:text-sm">
              We come to you
            </p>
            <p className="mt-2 max-w-xl text-xs font-semibold uppercase tracking-[0.12em] text-muted sm:text-sm">
              Roadside help stays — flats, jumps, fuel, and lockouts
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href="/shop/tires"
                className="w-full sm:w-auto"
              >
                {site.ctas.shopTires}
              </Button>
              <Button
                href="/shop/batteries"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                {site.ctas.shopBatteries}
              </Button>
              <Link
                href="/request"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-primary/25 bg-white px-5 text-sm font-bold text-primary transition-colors hover:bg-surface-muted sm:min-h-12 sm:w-auto sm:px-6"
              >
                {site.ctas.roadsideHelp}
              </Link>
            </div>
            <p className="mt-4 text-sm font-bold text-primary">
              <a href={site.phoneHref} className="underline decoration-primary/30 underline-offset-4 hover:decoration-accent">
                {site.ctas.callNow} {site.phone}
              </a>
            </p>
            <p className="mt-2 text-xs text-muted sm:text-sm">
              {site.hoursSummary}
            </p>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
