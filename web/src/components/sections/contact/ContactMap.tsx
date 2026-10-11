import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function ContactMap() {
  return (
    <Section className="py-12 sm:py-14">
      <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        {contactCopy.mapTitle}
      </h2>
      <p className="mt-2 max-w-xl text-base text-muted">
        {contactCopy.mapSubtitle}
      </p>

      {/*
        Embed-ready: replace inner placeholder with Google Maps iframe for Inkster / Metro Detroit.
      */}
      <div className="relative mt-8 overflow-hidden rounded-xl border border-primary/10 bg-white">
        <div
          className="relative aspect-[16/10] w-full bg-gradient-to-br from-primary/20 via-surface-muted to-accent/15 sm:aspect-[21/9]"
          aria-label={contactCopy.mapPlaceholderLabel}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-lg font-bold text-white"
              aria-hidden
            >
              📍
            </span>
            <p className="mt-4 text-base font-semibold text-primary">
              {contactCopy.mapPlaceholderLabel}
            </p>
            <p className="mt-2 max-w-md text-sm text-muted">
              {contactCopy.mapPlaceholderHint}
            </p>
            <p className="mt-3 text-sm font-medium text-primary">
              Based in {site.baseCity}, MI {site.baseZip}
            </p>
            <a
              href={site.address.mapsHref}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg border border-primary/20 bg-white px-5 text-sm font-semibold text-primary hover:bg-surface-muted"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
