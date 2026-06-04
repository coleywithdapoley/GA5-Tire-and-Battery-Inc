import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/10 bg-primary text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-lg font-bold">{site.name}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">
              {site.tagline}
            </p>
            <p className="mt-3 text-sm text-white/70">{site.serviceArea}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                href="/request"
                className="bg-accent text-white hover:bg-accent-dark"
              >
                {site.ctas.requestService}
              </Button>
              <Button
                href={site.phoneHref}
                variant="secondary"
                className="border-white/25 bg-white/10 text-white hover:bg-white/20"
              >
                {site.ctas.callNow}
              </Button>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/60">
              Pages
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/85 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/60">
              Visit us
            </p>
            <address className="mt-4 space-y-2 text-sm not-italic text-white/85">
              <p>{site.address.full}</p>
              <p>
                <a href={site.phoneHref} className="font-medium hover:text-white">
                  {site.phone}
                </a>
              </p>
              <p>
                <a href={site.emailHref} className="hover:text-white">
                  {site.email}
                </a>
              </p>
            </address>
            <ul className="mt-4 space-y-1.5 text-sm text-white/75">
              {site.hours.map((row) => (
                <li key={row.days}>
                  <span className="font-medium text-white/90">{row.days}:</span>{" "}
                  {row.time}
                </li>
              ))}
            </ul>
            <a
              href={site.address.mapsHref}
              className="mt-4 inline-block text-sm font-semibold text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.ctas.getDirections} →
            </a>
          </div>
        </div>

        <p className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-white/60 sm:text-left">
          © {year} {site.name}. Serving {site.locationLabel} and North Metro Atlanta.
        </p>
      </div>
    </footer>
  );
}
