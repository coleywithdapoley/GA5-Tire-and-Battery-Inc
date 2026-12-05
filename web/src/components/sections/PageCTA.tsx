import Link from "next/link";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

type PageCTAProps = {
  title: string;
  subtitle: string;
  layout?: "banner" | "panel";
  showContactLink?: boolean;
  className?: string;
};

export function PageCTA({
  title,
  subtitle,
  layout = "banner",
  showContactLink = false,
  className,
}: PageCTAProps) {
  const actions = (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
      <Link
        href="/request"
        className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-dark sm:w-auto"
      >
        {site.ctas.requestService}
      </Link>
      <a
        href={site.phoneHref}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-primary/20 bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-surface-muted sm:w-auto"
      >
        {site.ctas.callNow}
      </a>
    </div>
  );

  if (layout === "banner") {
    return (
      <Section className={className}>
        <div className="rounded-2xl border border-primary/10 bg-white px-6 py-10 text-center text-primary shadow-sm sm:px-10 sm:py-14">
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {actions}
          </div>
          <p className="mt-6 text-sm font-medium text-primary">
            {site.phone} · {site.locationLabel}
          </p>
          {showContactLink ? (
            <p className="mt-3 text-sm">
              <Link
                href="/contact"
                className="font-semibold text-accent underline underline-offset-2 hover:text-accent-dark"
              >
                {site.ctas.contactUs} →
              </Link>
            </p>
          ) : null}
        </div>
      </Section>
    );
  }

  return (
    <Section className={className}>
      <div
        className={cn(
          "flex flex-col items-start justify-between gap-6 rounded-xl border border-primary/10 bg-surface-muted px-6 py-8 text-primary sm:flex-row sm:items-center sm:px-8",
        )}
      >
        <div>
          <h2 className="text-lg font-semibold sm:text-xl">{title}</h2>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">
            {subtitle}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto">
          {actions}
          {showContactLink ? (
            <Link
              href="/contact"
              className="text-center text-sm font-semibold text-accent hover:underline sm:text-left"
            >
              {site.ctas.contactUs} →
            </Link>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
