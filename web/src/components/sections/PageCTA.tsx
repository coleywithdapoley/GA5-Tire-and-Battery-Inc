import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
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
  const actions = (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
      <Button
        href="/request"
        className={cn(
          layout === "banner" && "w-full bg-accent hover:bg-accent-dark sm:w-auto",
          layout === "panel" &&
            tone === "primary" &&
            "bg-accent text-white hover:bg-accent-dark",
        )}
      >
        {site.ctas.requestService}
      </Button>
      <Button
        href={site.phoneHref}
        variant="secondary"
        className={cn(
          layout === "banner" &&
            "w-full border-white/30 bg-transparent text-white hover:bg-white/10 sm:w-auto",
          layout === "panel" && tone === "primary" && "border-white/25 bg-white/10 text-white hover:bg-white/20",
        )}
      >
        {site.ctas.callNow}
      </Button>
    </div>
  );

  if (layout === "banner") {
    return (
      <Section className={className}>
        <div className="rounded-2xl bg-primary px-6 py-10 text-center text-white sm:px-10 sm:py-14">
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {actions}
          </div>
          <p className="mt-6 text-sm text-white/70">
            {site.phone} · {site.locationLabel}
          </p>
          {showContactLink ? (
            <p className="mt-3 text-sm">
              <Link href="/contact" className="font-semibold text-white underline-offset-2 hover:underline">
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
              "mt-2 max-w-xl text-sm leading-relaxed",
              tone === "primary" ? "text-white/80" : "text-muted",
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
                tone === "primary" ? "text-white/90 hover:text-white" : "text-accent hover:underline",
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
