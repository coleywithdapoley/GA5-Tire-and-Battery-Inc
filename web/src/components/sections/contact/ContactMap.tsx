import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

/** OpenStreetMap embed — stable without an API key; centered on Inkster / Metro Detroit */
const mapEmbedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
  "-83.55,42.15,-82.85,42.55",
)}&layer=mapnik&marker=${encodeURIComponent(
  `${site.geo.latitude},${site.geo.longitude}`,
)}`;

const openStreetMapLink = `https://www.openstreetmap.org/?mlat=${site.geo.latitude}&mlon=${site.geo.longitude}#map=11/${site.geo.latitude}/${site.geo.longitude}`;

export function ContactMap() {
  return (
    <Section className="py-10 sm:py-14">
      <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
        {contactCopy.mapTitle}
      </h2>
      <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
        {contactCopy.mapSubtitle}
      </p>

      <div className="relative mt-6 overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm sm:mt-8">
        <div className="relative aspect-[16/10] w-full sm:aspect-[21/9]">
          <iframe
            title={`${site.name} service area — ${site.baseCity}, MI`}
            src={mapEmbedSrc}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="flex flex-col gap-3 border-t border-primary/10 bg-white/95 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-sm font-medium text-primary">
            Pin: {site.baseCity}, MI {site.baseZip} — mobile across{" "}
            {site.locationLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={site.address.mapsHref}
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-accent px-4 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
            <a
              href={openStreetMapLink}
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-primary/20 bg-white px-4 text-sm font-bold text-primary transition-colors hover:bg-surface-muted"
              target="_blank"
              rel="noopener noreferrer"
            >
              Larger map
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
