import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-white">
      {/* Full-bleed atmosphere — truck/skyline photo when available */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(105deg, rgba(6,21,38,0.92) 0%, rgba(6,21,38,0.72) 45%, rgba(6,21,38,0.45) 100%), url('/images/hero-detroit-truck.jpg')",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/40"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-14 pt-20 sm:min-h-[70vh] sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-white/90">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-accent"
            aria-hidden
          />
          {site.locationLabel}
        </p>

        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          Mobile tire &amp; battery{" "}
          <span className="text-accent">roadside assistance</span>
        </h1>

        <p className="mt-5 inline-flex max-w-fit items-center rounded-md bg-accent px-4 py-2 text-sm font-bold uppercase tracking-wide text-white sm:text-base">
          We come to you
        </p>
        <p className="mt-3 text-base text-white/85 sm:text-lg">
          Home · Work · Roadside
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            href="/request"
            className="w-full bg-accent hover:bg-accent-dark sm:w-auto"
          >
            {site.ctas.requestService}
          </Button>
          <a
            href={site.phoneHref}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-red-50 sm:w-auto"
          >
            {site.ctas.callNow} {site.phone}
          </a>
        </div>

        <p className="mt-6 text-sm text-white/75">{site.hoursSummary}</p>
      </div>
    </section>
  );
}
