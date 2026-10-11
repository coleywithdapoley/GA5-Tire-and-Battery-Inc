import Link from "next/link";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

type PageCTAProps = {
  title: string;
  subtitle: string;
  layout?: "banner" | "panel";
  tone?: "primary" | "muted";
  showContactLink?: boolean;
  className?: string;
};

export function PageCTA({
  title,
  subtitle,
  layout = "banner",
  tone = "primary",
  showContactLink = false,
  className,
}: PageCTAProps) {
  const onDark = layout === "banner" || tone === "primary";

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
        className={cn(
          "inline-flex min-h-12 w-full items-center justify-center rounded-lg px-6 text-sm font-semibold transition-colors sm:w-auto",
          onDark
            ? "bg-white text-primary hover:bg-red-50"
            : "border border-primary/20 bg-white text-primary hover:bg-surface-muted",
        )}
      >
        {site.ctas.callNow}
      </a>
    </div>
  );

  if (layout === "banner") {
    return (
      <Section className={className}>
        <div className="rounded-2xl bg-primary px-6 py-10 text-center text-white sm:px-10 sm:py-14">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white sm:text-lg">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {actions}
          </div>
          <p className="mt-6 text-sm font-medium text-white">
            {site.phone} · {site.locationLabel}
          </p>
          {showContactLink ? (
            <p className="mt-3 text-sm">
              <Link
                href="/contact"
                className="font-semibold text-white underline underline-offset-2 hover:text-red-200"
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
          "flex flex-col items-start justify-between gap-6 rounded-xl border px-6 py-8 sm:flex-row sm:items-center sm:px-8",
          tone === "primary"
            ? "border-primary/10 bg-primary text-white"
            : "border-primary/10 bg-surface-muted text-primary",
        )}
      >
        <div>
          <h2 className="text-lg font-semibold sm:text-xl">{title}</h2>
          <p
            className={cn(
              "mt-2 max-w-xl text-base leading-relaxed",
              tone === "primary" ? "text-white" : "text-muted",
            )}
          >
            {subtitle}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto">
          {actions}
          {showContactLink ? (
            <Link
              href="/contact"
              className={cn(
                "text-center text-sm font-semibold sm:text-left",
                tone === "primary"
                  ? "text-white underline underline-offset-2 hover:text-red-200"
                  : "text-accent hover:underline",
              )}
            >
              {site.ctas.contactUs} →
            </Link>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
