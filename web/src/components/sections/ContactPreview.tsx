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
            title="Customer Support"
            subtitle="Need help with product selection, orders, shipping or mobile installation? Contact our customer support team."
            className="mb-0"
          />
          <address className="not-italic text-sm leading-relaxed text-muted">
            <p className="font-semibold text-primary">{site.name}</p>
           <p className="mt-2">Online Tire & Battery Retailer</p>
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
            <Button href="/shop/tires">Shop Tires</Button>
            <Button href="/contact" variant="secondary">
             Contact Us
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted">
            Need mobile installation?{" "}
            <Link href="/availability" className="font-semibold text-accent hover:underline">
             Check Installation Availability
            </Link>
          </p>
        </div>

      <div className="flex min-h-[220px] flex-col justify-center rounded-xl border border-primary/10 bg-surface-muted p-6">
  <h3 className="text-lg font-bold text-primary">
    Nationwide Tire Delivery
  </h3>
  <p className="mt-2 text-sm text-muted">
    Shop tires online and have them delivered straight to your door.
  </p>
  <h3 className="mt-4 text-lg font-bold text-primary">
    Mobile Tire &amp; Battery Installation
  </h3>
  <p className="mt-2 text-sm text-muted">
    Available in select areas throughout Metro Detroit, Michigan.
  </p>
</div>  
      </div>
    </Section>
  );
}
