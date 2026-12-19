import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function HomeCTA() {
  return (
    <Section id="cta" className="py-12 sm:py-16">
      <div className="relative overflow-hidden rounded-2xl border border-primary/10 bg-white px-6 py-12 text-primary shadow-sm sm:px-12 sm:py-14">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {site.locationLabel}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Shop Tires & Batteries With Confidence
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Shop quality tires and automotive batteries online. Enjoy nationwide tire delivery and convenient mobile installation in select areas.
          </p>
          <a
            href={site.phoneHref}
            className="mt-3 inline-block text-lg font-bold text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
          >
            {site.phone}
          </a>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              href="/shop/tires"
              className="w-full min-w-[12rem] bg-accent text-white hover:bg-accent-dark sm:w-auto"
            >
              Shop Tires
            </Button>
            <a
              href="/shop/batteries"
              className="inline-flex min-h-12 w-full min-w-[12rem] items-center justify-center rounded-lg border border-primary/20 bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-surface-muted sm:w-auto"
            >
              Shop Batteries
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
