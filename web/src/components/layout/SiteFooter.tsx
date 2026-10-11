import Link from "next/link";
import { site } from "@/content/site";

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
              Contact
            </p>
            <address className="mt-4 space-y-2 text-sm not-italic text-white/85">
              <p>{site.address.full}</p>
              <p>
                <a
                  href={site.phoneHref}
                  className="font-semibold text-white hover:text-red-200"
                >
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
          </div>
        </div>

        <p className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-white/60 sm:text-left">
          © {year} {site.name}. Mobile service across {site.locationLabel}.
        </p>
      </div>
    </footer>
  );
}
