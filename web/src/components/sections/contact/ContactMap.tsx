import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ContactMap() {
  return (
    <Section muted>
      <SectionHeader
        title={contactCopy.mapTitle}
        subtitle={contactCopy.mapSubtitle}
        className="mb-8"
      />

      {/*
        Embed-ready: replace the inner placeholder with a Google Maps iframe, e.g.
        <iframe
          title="GA5 Tire and Battery Inc location"
          src="https://www.google.com/maps/embed?pb=..."
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      */}
      <div className="relative overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm">
        <div
          className="relative aspect-[16/10] w-full bg-gradient-to-br from-primary/15 via-surface-muted to-accent/10 sm:aspect-[21/9]"
          aria-label={contactCopy.mapPlaceholderLabel}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p className="text-sm font-semibold text-primary">
              {contactCopy.mapPlaceholderLabel}
            </p>
            <p className="mt-2 max-w-md text-sm text-muted">
              {contactCopy.mapPlaceholderHint}
            </p>
            <p className="mt-4 text-sm font-medium text-primary">
              {site.address.full}
            </p>
            <Button
              href={site.address.mapsHref}
              variant="secondary"
              className="mt-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
