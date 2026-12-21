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
      {
        label: "Free Nationwide Tire Shipping",
        href: "/shop/tires",
      },
    ],
  },
  {
    title: "Customer Support",
    links: [
      {
        label: "Frequently Asked Questions",
        href: "/faq",
      },
      { label: "Order Support", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Mobile Services",
    links: [
      {
        label: "Mobile Tire & Battery Installation",
        href: "/services",
      },
      {
        label: "Check Installation Availability",
        href: "/availability",
      },
      { label: "Service Pricing", href: "/pricing" },
      { label: "Roadside Assistance", href: "/services" },
      { label: "Request Service", href: "/request" },
    ],
  },
  {
    title: "Our Company",
    links: [
      { label: "About GA5", href: "/about" },
      {
        label: "Installer Opportunities",
        href: "/partners",
      },
    ],
  },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="w-full"
      style={{
        background: "#0B1D35",
        color: "#FFFFFF",
      }}
    >

      {/* RED PROMOTIONAL STRIP */}

      <div
        className="w-full px-4 py-6 text-center"
        style={{
          background: "#CF1235",
          color: "#FFFFFF",
        }}
      >

        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-3">

          <div>

            <p className="text-base font-extrabold uppercase text-white">
              Free Nationwide Tire Shipping
            </p>

            <p className="mt-1 text-sm text-white">
              Delivered straight to your door on eligible orders
            </p>

          </div>

          <div>

            <p className="text-base font-extrabold uppercase text-white">
              Convenient Mobile Installation
            </p>

            <p className="mt-1 text-sm text-white">
              Available in select Metro Detroit areas
            </p>

          </div>

          <div>

            <p className="text-base font-extrabold uppercase text-white">
              Quality Tires & Batteries
            </p>

            <p className="mt-1 text-sm text-white">
              Shop trusted automotive brands
            </p>

          </div>

        </div>

      </div>

      {/* DARK NAVY FOOTER */}

      <div
        className="w-full"
        style={{
          background: "#0B1D35",
          color: "#FFFFFF",
        }}
      >

        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">

          {/* COMPANY INFORMATION AND NEWSLETTER */}

          <div className="grid gap-10 lg:grid-cols-2">

            <div>

              <p className="text-2xl font-extrabold text-white">
                {site.name}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#DCE5F0]">
                Your online destination for quality tires and
                automotive batteries. Shop competitive prices,
                manufacturer rebates, and free nationwide shipping
                on eligible tire orders. Enjoy convenient mobile
                tire and battery installation in select areas
                throughout Metro Detroit.
              </p>

              <p className="mt-4 text-base font-semibold text-white">
                {site.locationLabel}
              </p>

              <p className="mt-1 text-sm text-[#DCE5F0]">
                Serving customers nationwide.
              </p>

            </div>

            <div>

              <p className="mb-4 text-xl font-extrabold text-white">
                Stay Connected & Save
              </p>

              <div className="rounded-lg bg-white p-5 text-[#0B1D35]">

                <NewsletterSignup />

              </div>

            </div>

          </div>

          {/* FOOTER NAVIGATION */}

          <div
            className="mt-10 grid gap-8 border-t pt-10 sm:grid-cols-2 lg:grid-cols-4"
            style={{ borderColor: "#40536D" }}
          >

            {footerColumns.map((column) => (

              <div key={column.title}>

                <p className="text-base font-extrabold uppercase tracking-wide text-white">
                  {column.title}
                </p>

                <ul className="mt-5 space-y-3 text-sm">

                  {column.links.map((item) => (

                    <li key={item.href + item.label}>

                      <Link
                        href={item.href}
                        className={`transition-colors hover:text-white hover:underline ${
                          item.href === "/partners"
                            ? "font-semibold text-white"
                            : "text-[#DCE5F0]"
                        }`}
                      >
                        {item.label}
                      </Link>

                    </li>

                  ))}

                </ul>

              </div>

            ))}

          </div>

          {/* CONTACT INFORMATION */}

          <address
            className="mt-10 grid gap-8 border-t pt-8 text-sm not-italic text-white sm:grid-cols-2"
            style={{ borderColor: "#40536D" }}
          >

            <div className="space-y-3">

              <p className="text-base font-extrabold uppercase text-white">
                Contact GA5
              </p>

              <p className="text-[#DCE5F0]">
                {site.locationLabel}
              </p>

              <p className="text-[#DCE5F0]">
                Mobile installation in select Metro Detroit areas
              </p>

              <p>

                <a
                  href={site.phoneHref}
                  className="text-lg font-bold text-white hover:underline"
                >
                  {site.phone}
                </a>

              </p>

              <p>

                <a
                  href={site.emailHref}
                  className="text-[#DCE5F0] hover:text-white hover:underline"
                >
                  {site.email}
                </a>

              </p>

            </div>

            <div>

              <p className="mb-3 text-base font-extrabold uppercase text-white">
                Business Hours
              </p>

              <ul className="space-y-2 text-[#DCE5F0]">

                {site.hours.map((row) => (

                  <li key={row.days}>

                    <span className="font-semibold text-white">
                      {row.days}:
                    </span>{" "}

                    {row.time}

                  </li>

                ))}

              </ul>

            </div>

          </address>

          {/* COPYRIGHT */}

          <div
            className="mt-10 border-t pt-6 text-center"
            style={{ borderColor: "#40536D" }}
          >

            <p className="text-sm text-[#DCE5F0]">
              © {year} {site.name}. All rights reserved.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}
