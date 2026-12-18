import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function ContactInfo() {
  return (
    <Section muted className="py-6 sm:py-14">
      <h2 className="text-xl font-bold tracking-tight text-primary sm:text-3xl">
        {contactCopy.infoTitle}
      </h2>
      <p className="mt-2 max-w-xl text-base text-muted">
        {contactCopy.infoSubtitle}
      </p>

      <div className="mt-5 grid gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-primary/10 bg-white p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            Phone
          </p>
          <a
            href={site.phoneHref}
            className="mt-2 block text-2xl font-bold text-primary hover:text-accent sm:mt-3 sm:text-3xl"
          >
            {site.phone}
          </a>
          <p className="mt-2 text-sm text-muted">
            Call or text — best for urgent roadside help.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={site.phoneHref}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-dark"
            >
              {site.ctas.callNow}
            </a>
            <a
              href={site.smsHref}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-primary/20 bg-white px-5 text-sm font-semibold text-primary hover:bg-surface-muted"
            >
              {site.ctas.textShop}
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-primary/10 bg-white p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            Base & hours
          </p>
          <p className="mt-3 text-lg font-semibold text-primary">
            {site.baseCity}, MI {site.baseZip}
          </p>
          <p className="mt-1 text-sm text-muted">
            Mobile service — we come to your location.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            {site.hours.map((row) => (
              <li key={row.days} className="flex justify-between gap-4">
                <span className="font-medium text-primary">{row.days}</span>
                <span className="text-muted">{row.time}</span>
              </li>
            ))}
          </ul>
          <a
            href={site.emailHref}
            className="mt-5 inline-block text-sm font-semibold text-accent hover:underline"
          >
            {site.email}
          </a>
        </div>
      </div>
    </Section>
  );
}
