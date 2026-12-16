import Link from "next/link";
import { NewsletterSignup } from "@/components/sections/NewsletterSignup";
import { site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/10 bg-surface-muted text-primary">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-lg font-bold">{site.name}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              {site.tagline}
            </p>
            <p className="mt-3 text-sm text-muted">{site.serviceArea}</p>
            <div className="mt-6 max-w-md">
              <NewsletterSignup />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">
              Pages
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-primary/85 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/faq" className="text-primary/85 hover:text-accent">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">
              Contact
            </p>
            <address className="mt-4 space-y-2 text-sm not-italic text-primary/85">
              <p>{site.address.full}</p>
              <p>
                <a
                  href={site.phoneHref}
                  className="font-semibold text-primary hover:text-accent"
                >
                  {site.phone}
                </a>
              </p>
              <p>
                <a href={site.emailHref} className="hover:text-accent">
                  {site.email}
                </a>
              </p>
            </address>
            <ul className="mt-4 space-y-1.5 text-sm text-muted">
              {site.hours.map((row) => (
                <li key={row.days}>
                  <span className="font-medium text-primary">{row.days}:</span>{" "}
                  {row.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-primary/10 pt-6 text-center text-xs text-muted sm:text-left">
          © {year} {site.name}. Mobile service across {site.locationLabel}.
        </p>
      </div>
    </footer>
  );
}
