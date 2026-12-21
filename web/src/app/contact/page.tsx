import Link from "next/link";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { ContactMap } from "@/components/sections/contact/ContactMap";
import { ContactMessageForm } from "@/components/sections/contact/ContactMessageForm";
import { ServiceAreaSection } from "@/components/sections/contact/ServiceAreaSection";
import { site } from "@/content/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us & Customer Support",
  description:
    "Contact GA5 Tire & Battery for assistance with tire and battery purchases, existing orders, shipping and mobile installation in select Metro Detroit service areas.",
  path: pageSeo.contact.path,
  keywords: [...pageSeo.contact.keywords],
});

export default function ContactPage() {
  return (
    <>
      {/* CUSTOMER SUPPORT HERO */}

      <ContactHero />

      {/* PHONE, EMAIL AND HOURS */}

      <ContactInfo />

      {/* CUSTOMER SUPPORT RESOURCES */}

      <section
        style={{ backgroundColor: "#F5F7FA" }}
        className="border-y border-primary/10 px-5 py-10 sm:px-8 sm:py-12"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-6 border-l-4 border-accent pl-4">

            <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
              How Can We Help?
            </h2>

            <p className="mt-2 text-sm text-muted sm:text-base">
              Find the information you need before contacting
              our customer support team.
            </p>

          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                title: "Products & Purchasing",
                description:
                  "Explore tire and battery options and purchasing information.",
                href: "/shop/tires",
                button: "Shop Tires",
              },
              {
                title: "Orders & Shipping",
                description:
                  "Find answers about orders, delivery, returns and warranties.",
                href: "/faq",
                button: "Visit Help Center",
              },
              {
                title: "Service & Installation",
                description:
                  "Review mobile installation packages and standard service rates.",
                href: "/pricing",
                button: "View Pricing",
              },
              {
                title: "Deals & Special Offers",
                description:
                  "Explore available manufacturer rebates and promotions.",
                href: "/deals",
                button: "View Current Offers",
              },
            ].map((item) => (

              <article
                key={item.title}
                className="flex h-full flex-col rounded-xl border border-primary/10 border-t-4 border-t-accent bg-white p-5 shadow-sm"
              >

                <h3 className="font-display text-lg font-extrabold uppercase leading-tight text-primary">
                  {item.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center font-extrabold text-accent hover:underline"
                >
                  {item.button} →
                </Link>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* CUSTOMER SUPPORT MESSAGE FORM */}

      <ContactMessageForm />

      {/* MOBILE INSTALLATION COVERAGE */}

      <section
        style={{
          backgroundColor: "#0B1F3A",
          color: "#FFFFFF",
        }}
        className="border-b-4 border-accent px-5 py-9 sm:px-8 sm:py-12"
      >

        <div className="mx-auto max-w-4xl text-center">

          <h2 className="font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
            Local Mobile Installation
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            While GA5 offers nationwide tire shopping,
            professional mobile tire and battery installation
            is available in select Metro Detroit communities.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">

            <Link
              href="/availability"
              className="rounded-lg bg-accent px-7 py-3 text-sm font-extrabold text-white transition hover:brightness-90"
            >
              Check Your Area
            </Link>

            <Link
              href="/request"
              className="rounded-lg border-2 border-white px-7 py-3 text-sm font-extrabold text-white transition hover:bg-white hover:text-primary"
            >
              Request Service
            </Link>

          </div>

        </div>

      </section>

      {/* EXISTING SERVICE AREA INFORMATION */}

      <ServiceAreaSection />

      {/* EXISTING SERVICE AREA MAP */}

      <ContactMap />

      {/* BOTTOM CUSTOMER SUPPORT BANNER */}

      <section
        style={{
          backgroundColor: "#C8102E",
          color: "#FFFFFF",
        }}
        className="px-5 py-9 sm:px-8 sm:py-12"
      >

        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">

          <div>

            <h2 className="font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              Prefer to Speak With Someone?
            </h2>

            <p className="mt-2 text-sm text-white/90 sm:text-base">
              Customer support is available from 8 AM to
              8 PM, seven days a week.
            </p>

          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

            <a
              href={site.phoneHref}
              className="rounded-lg bg-white px-7 py-3 text-center text-sm font-extrabold text-accent transition hover:bg-slate-100"
            >
              Call {site.phone}
            </a>

            <a
              href={site.smsHref}
              className="rounded-lg border-2 border-white px-7 py-3 text-center text-sm font-extrabold text-white transition hover:bg-white hover:text-accent"
            >
              Send a Text
            </a>

          </div>

        </div>

      </section>

    </>
  );
}
