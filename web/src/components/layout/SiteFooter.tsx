import Link from "next/link";
import { NewsletterSignup } from "@/components/sections/NewsletterSignup";
import { site } from "@/content/site";

const footerColumns = [
  {
    title: "Shop Online",
    links: [
      { label: "Shop Tires", href: "/shop/tires" },
      { label: "Shop Batteries", href: "/shop/batteries" },
      { label: "Deals & Rebates", href: "/deals" },
      { label: "Free Nationwide Tire Shipping", href: "/shop/tires" },
    ],
  },
  {
    title: "Customer Support",
    links: [
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Order Support", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Mobile Services",
    links: [
      { label: "Mobile Tire & Battery Installation", href: "/services#installation" },
      { label: "Check Installation Availability", href: "/availability" },
      { label: "Service Pricing", href: "/pricing" },
      { label: "Roadside Assistance", href: "/services" },
      { label: "Request Service", href: "/request" },
    ],
  },
  {
    title: "Our Company",
    links: [
      { label: "About GA5", href: "/about" },
      { label: "Installer Partners", href: "/partners" },
    ],
  },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/10 bg-surface-muted text-primary">

      <div className="bg-primary px-4 py-5 text-center text-white">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
          <div>
            <p className="text-base font-extrabold uppercase">
              Free Nationwide Tire Shipping
            </p>
            <p className="mt-1 text-xs text-white/80">
              Delivered straight to your door
            </p>
          </div>

          <div>
            <p className="text-base font-extrabold uppercase">
              Convenient Mobile Installation
            </p>
            <p className="mt-1 text-xs text-white/80">
              Available in select Metro Detroit areas
            </p>
          </div>

          <div>
            <p className="text-base font-extrabold uppercase">
              Quality Tires & Batteries
            </p>
            <p className="mt-1 text-xs text-white/80">
              Shop trusted automotive brands
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="max-w-xl">
          <p className="text-xl font-extrabold">
            {site.name}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            Your online destination for quality tires and automotive
            batteries. Enjoy free nationwide tire shipping,
            competitive prices, manufacturer rebates, and convenient
            mobile tire and battery installation in select areas
            throughout Metro Detroit, Michigan.
          </p>

          <div className="mt-6">
            <p className="mb-2 text-base font-bold">
              Stay Connected & Save
            </p>
            <p className="mb-3 text-sm text-muted">
              Sign up for exclusive offers, tire deals, and manufacturer rebates.
            </p>
            <NewsletterSignup />
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-extrabold uppercase tracking-wide text-primary">
                {column.title}
              </p>

              <ul className="mt-4 space-y-3 text-sm">
                {column.links.map((item) => (
                  <li key={item.href + item.label}>
                    <Link
                      href={item.href}
                      className="text-primary/85 hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <address className="mt-10 space-y-2 text-sm not-italic text-primary/85">
          <p className="font-bold uppercase">
            Contact GA5
          </p>

          <p>Serving customers nationwide</p>
          <p>Mobile installation in select Metro Detroit areas</p>

          <p>
            <a
              href={site.phoneHref}
              className="font-semibold text-primary hover:text-accent"
            >
              {site.phone}
            </a>
            {" · "}
            <a
              href={site.emailHref}
              className="hover:text-accent"
            >
              {site.email}
            </a>
          </p>

          <ul className="space-y-1 text-muted">
            {site.hours.map((row) => (
              <li key={row.days}>
                <span className="font-medium text-primary">
                  {row.days}:
                </span>{" "}
                {row.time}
              </li>
            ))}
          </ul>
        </address>

        <p className="mt-10 border-t border-primary/10 pt-6 text-center text-xs text-muted sm:text-left">
          © {year} {site.name}. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
