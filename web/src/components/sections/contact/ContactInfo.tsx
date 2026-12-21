import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function ContactInfo() {
  return (
    <Section className="py-8 sm:py-12">

      <div className="mb-7 border-l-4 border-accent pl-4">

        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          Connect With GA5
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Have a question about a product, an existing
          order, delivery or mobile installation?
          Our customer support team is here to help.
        </p>

      </div>

      <div className="grid gap-5 md:grid-cols-3">

        {/* PHONE AND TEXT */}

        <div className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">

          <div
            style={{ backgroundColor: "#C8102E" }}
            className="px-5 py-4 text-white"
          >

            <h3 className="font-display text-lg font-extrabold uppercase">
              Call or Text
            </h3>

          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">

            <a
              href={site.phoneHref}
              className="text-2xl font-extrabold tracking-tight text-primary hover:text-accent"
            >
              {site.phone}
            </a>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              Speak with our team about product availability,
              purchasing assistance, appointments and
              general customer support.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2">

              <a
                href={site.phoneHref}
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-3 text-sm font-extrabold text-white transition hover:brightness-90"
              >
                Call Now
              </a>

              <a
                href={site.smsHref}
                className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-primary/15 px-3 text-sm font-extrabold text-primary transition hover:bg-slate-50"
              >
                Send Text
              </a>

            </div>

          </div>

        </div>

        {/* EMAIL SUPPORT */}

        <div className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">

          <div
            style={{ backgroundColor: "#0B1F3A" }}
            className="px-5 py-4 text-white"
          >

            <h3 className="font-display text-lg font-extrabold uppercase">
              Email Support
            </h3>

          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">

            <a
              href={site.emailHref}
              className="break-all text-lg font-extrabold text-primary hover:text-accent"
            >
              {site.email}
            </a>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              Contact us about orders, shipping, product
              information, returns, warranties or other
              customer service questions.
            </p>

            <a
              href={site.emailHref}
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-5 text-sm font-extrabold text-white transition hover:brightness-110"
            >
              Send an Email
            </a>

          </div>

        </div>

        {/* CUSTOMER SUPPORT HOURS */}

        <div className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">

          <div
            style={{ backgroundColor: "#C8102E" }}
            className="px-5 py-4 text-white"
          >

            <h3 className="font-display text-lg font-extrabold uppercase">
              Customer Support Hours
            </h3>

          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">

            <p className="text-2xl font-extrabold text-primary">
              8 AM – 8 PM
            </p>

            <p className="mt-1 text-sm font-bold text-accent">
              Seven Days a Week
            </p>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              Based in Metro Detroit, Michigan, GA5 operates
              as an online automotive retailer with mobile
              installation available in select service areas.
            </p>

            <a
              href="/faq"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-primary/15 px-5 text-sm font-extrabold text-primary transition hover:bg-slate-50"
            >
              Visit Help Center
            </a>

          </div>

        </div>

      </div>

      {/* ONLINE SHOPPING AVAILABILITY */}

      <div className="mt-6 rounded-xl border-l-4 border-accent bg-slate-50 px-5 py-4">

        <p className="text-sm leading-relaxed text-primary">

          <span className="font-extrabold text-accent">
            Shop online anytime.
          </span>

          {" "}Browse tires and batteries at your convenience,
          even outside regular customer support hours.

        </p>

      </div>

    </Section>
  );
}
