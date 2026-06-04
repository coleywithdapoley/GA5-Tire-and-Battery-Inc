import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function HeroSection() {
  return (
    <Section className="bg-gradient-to-b from-surface-muted to-white pt-12 sm:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            {site.locationLabel} · Local tire &amp; battery shop
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Tires and batteries done right — with service you can trust
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {site.tagline}. From new tires and battery replacement to rotations
            and flat repair, our team helps you get back on the road safely.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/request">{site.ctas.requestService}</Button>
            <Button href={site.phoneHref} variant="secondary">
              {site.ctas.callNow}
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted">{site.hoursSummary}</p>
        </div>

        <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-semibold text-primary">Need help today?</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex gap-2">
              <span className="font-semibold text-accent" aria-hidden>
                ✓
              </span>
              Tire install, rotation, and flat repair
            </li>
            <li className="flex gap-2">
              <span className="font-semibold text-accent" aria-hidden>
                ✓
              </span>
              Battery testing and replacement
            </li>
            <li className="flex gap-2">
              <span className="font-semibold text-accent" aria-hidden>
                ✓
              </span>
              Straight answers — no pressure, no surprises
            </li>
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/services" variant="ghost" className="px-0 sm:px-6">
              {site.ctas.viewServices} →
            </Button>
            <Button
              href={site.address.mapsHref}
              variant="ghost"
              className="px-0 sm:px-6"
            >
              {site.ctas.getDirections} →
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
