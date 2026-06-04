import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

function ContactBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-primary/10 bg-white p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">
        {label}
      </p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export function ContactInfo() {
  return (
    <Section>
      <SectionHeader
        title={contactCopy.infoTitle}
        subtitle={contactCopy.infoSubtitle}
        className="mb-8"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <ContactBlock label="Phone">
          <a
            href={site.phoneHref}
            className="text-2xl font-bold text-primary hover:text-accent sm:text-3xl"
          >
            {site.phone}
          </a>
          <p className="mt-2 text-sm text-muted">
            Call or text during business hours for the fastest response.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href={site.phoneHref} className="min-h-11 px-5 text-sm">
              {site.ctas.callNow}
            </Button>
            <Button href={site.smsHref} variant="secondary" className="min-h-11 px-5 text-sm">
              {site.ctas.textShop}
            </Button>
          </div>
        </ContactBlock>

        <ContactBlock label="Address">
          <address className="not-italic">
            <p className="text-lg font-semibold text-primary">{site.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.state} {site.address.postalCode}
            </p>
          </address>
          <Button
            href={site.address.mapsHref}
            variant="secondary"
            className="mt-4 min-h-11 px-5 text-sm"
          >
            {site.ctas.getDirections}
          </Button>
        </ContactBlock>

        <ContactBlock label="Email">
          <a
            href={site.emailHref}
            className="text-base font-semibold text-primary hover:text-accent sm:text-lg"
          >
            {site.email}
          </a>
          <p className="mt-2 text-sm text-muted">
            For general questions. Service requests are faster through the
            request form.
          </p>
          <Button href="/request" variant="ghost" className="mt-4 min-h-11 px-5 text-sm">
            {site.ctas.requestService}
          </Button>
        </ContactBlock>
      </div>

      <div className="mt-6 rounded-xl border border-primary/10 bg-surface-muted p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-primary">Business hours</h2>
        <ul className="mt-4 divide-y divide-primary/10">
          {site.hours.map((row) => (
            <li
              key={row.days}
              className="flex justify-between gap-4 py-3 text-sm first:pt-0 last:pb-0"
            >
              <span className="font-medium text-primary">{row.days}</span>
              <span className="text-muted">{row.time}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Closed Sunday. Hours may change on holidays — call ahead if you are
          unsure.
        </p>
      </div>
    </Section>
  );
}
