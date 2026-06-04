import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ContactPreview() {
  return (
    <Section id="contact">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeader
            title="Visit or call"
            subtitle="Stop by the shop, give us a call, or request service online."
            className="mb-0"
          />
          <address className="not-italic text-sm leading-relaxed text-muted">
            <p className="font-semibold text-primary">{site.name}</p>
            <p className="mt-2">{site.address.full}</p>
            <p className="mt-2">
              <a
                href={site.phoneHref}
                className="font-medium text-accent hover:underline"
              >
                {site.phone}
              </a>
            </p>
            <p className="mt-1">
              <a href={site.emailHref} className="hover:underline">
                {site.email}
              </a>
            </p>
          </address>
          <p className="mt-4 text-sm text-muted">{site.hoursSummary}</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {site.hours.map((row) => (
              <li key={row.days} className="flex max-w-xs justify-between gap-4">
                <span className="font-medium text-primary">{row.days}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.address.mapsHref}>{site.ctas.getDirections}</Button>
            <Button href="/contact" variant="secondary">
              {site.ctas.contactUs} →
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted">
            Need service?{" "}
            <Link href="/request" className="font-semibold text-accent hover:underline">
              {site.ctas.requestService}
            </Link>
          </p>
        </div>

        <div
          className="flex min-h-[220px] flex-col justify-end rounded-xl border border-primary/10 bg-gradient-to-br from-primary/15 via-surface-muted to-accent/10 p-6 sm:min-h-[280px]"
          aria-label="Map preview"
        >
          <p className="text-sm font-semibold text-primary">Location preview</p>
          <p className="mt-1 text-sm text-muted">{site.address.full}</p>
          <p className="mt-2 text-xs text-muted">Serving {site.serviceArea}</p>
          <a
            href={site.address.mapsHref}
            className="mt-4 text-sm font-semibold text-accent hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.ctas.getDirections} →
          </a>
        </div>
      </div>
    </Section>
  );
}
