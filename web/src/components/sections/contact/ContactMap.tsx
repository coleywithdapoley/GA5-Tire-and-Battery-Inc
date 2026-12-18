import Image from "next/image";
import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function ContactMap() {
  return (
    <Section className="py-6 sm:py-14">
      <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
        {contactCopy.mapTitle}
      </h2>
      <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
        {contactCopy.mapSubtitle}
      </p>

      <div className="relative mt-6 overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm sm:mt-8">
        <div className="relative w-full bg-white">
          <Image
            src="/images/ga5-the-box-map.jpg"
            alt="The Box service area map: I-275 west, I-94 south, M-39 east, I-96 north. Cities inside include Inkster, Westland, Garden City, Wayne, Livonia, Dearborn Heights, and Redford Township."
            width={1024}
            height={675}
            className="h-auto w-full"
            sizes="(max-width: 1024px) 100vw, 1152px"
            priority={false}
          />
        </div>

        <div className="flex flex-col items-start gap-3 border-t border-primary/10 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <p className="text-sm font-medium text-primary">
              Blue area = The Box (standard service). Grey = outside, still available with a travel fee.
            </p>
            <p className="mt-1 text-xs text-muted">
              Base: {site.baseCity}, MI {site.baseZip}
            </p>
          </div>
          <a
            href={site.address.mapsHref}
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg bg-accent px-4 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
            target="_blank"
            rel="noopener noreferrer"
          >
            Directions to Inkster
          </a>
        </div>
      </div>
    </Section>
  );
}
