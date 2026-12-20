import Link from "next/link";
import { NewsletterSignup } from "@/components/sections/NewsletterSignup";
import { site } from "@/content/site";

const footerColumns = [
  {
    title: "Shopping",
    links: [
      { label: "Shop Tires", href: "/shop/tires" },
      { label: "Shop Batteries", href: "/shop/batteries" },
      { label: "Deals & Rebates", href: "/deals" },
    ],
  },
  {
    title: "Customer Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Local Services",
    links: [
      { label: "Mobile Installation", href: "/services" },
      { label: "Check Your Area", href: "/availability" },
      { label: "The Box", href: "/contact" },
      { label: "Service Pricing", href: "/pricing" },
      { label: "Roadside Assistance", href: "/services" },
      { label: "Request Service", href: "/request" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Installer Partners", href: "/partners" },
    ],
  },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/10 bg-surface-muted text-primary">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-md">
          <p className="text-lg font-bold">{site.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Tire deals, battery offers, and mobile installation in The Box.
            Inkster and The Box describe where the truck installs, not a limit
            on shopping.
          </p>
          <div className="mt-6">
            <NewsletterSignup />
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-semibold uppercase tracking-wide text-muted">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {column.links.map((item) => (
                  <li key={item.href + item.label}>
                    <Link href={item.href} className="text-primary/85 hover:text-accent">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <address className="mt-10 space-y-2 text-sm not-italic text-primary/85">
          <p>{site.address.full}</p>
          <p>
            <a href={site.phoneHref} className="font-semibold text-primary hover:text-accent">
              {site.phone}
            </a>
            {" · "}
            <a href={site.emailHref} className="hover:text-accent">
              {site.email}
            </a>
          </p>
          <ul className="space-y-1 text-muted">
            {site.hours.map((row) => (
              <li key={row.days}>
                <span className="font-medium text-primary">{row.days}:</span> {row.time}
              </li>
            ))}
          </ul>
        </address>

        <p className="mt-10 border-t border-primary/10 pt-6 text-center text-xs text-muted sm:text-left">
          © {year} {site.name}.
        </p>
      </div>
    </footer>
  );
}
