import Image from "next/image";
import Link from "next/link";
import { PartnerApplicationForm } from "@/components/sections/partners/PartnerApplicationForm";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Become an Installer Partner",
  description:
    "Explore partnership opportunities with GA5 Tire & Battery for independent tire shops, automotive service providers and mobile installers.",
  path: pageSeo.partners.path,
  keywords: [...pageSeo.partners.keywords],
});

const partnerTypes = [
  {
    title: "Independent Tire Shops",
    description:
      "Established tire businesses equipped to provide professional mounting, balancing and installation services.",
  },
  {
    title: "Mobile Tire Installers",
    description:
      "Independent mobile service providers with the equipment and experience to perform on-site tire installation.",
  },
  {
    title: "Automotive Service Providers",
    description:
      "Qualified automotive businesses interested in providing tire or battery installation services.",
  },
];

const partnerBenefits = [
  {
    title: "New Business Opportunities",
    description:
      "Be considered for potential installation referrals as GA5 develops its partner network.",
  },
  {
    title: "Expand Your Customer Reach",
    description:
      "Connect with opportunities involving customers purchasing automotive products online.",
  },
  {
    title: "Maintain Your Business Identity",
    description:
      "Explore a business-to-business partnership while continuing to operate your own independent business.",
  },
  {
    title: "Grow Alongside GA5",
    description:
      "Participate in the development of a convenient and accessible automotive installation network.",
  },
];

const applicationSteps = [
  {
    number: "1",
    title: "Submit Your Application",
    description:
      "Tell us about your business, experience, equipment and service locations.",
  },
  {
    number: "2",
    title: "Business Review",
    description:
      "GA5 reviews your application and may contact you for additional information.",
  },
  {
    number: "3",
    title: "Discuss Partnership Opportunities",
    description:
      "Qualified applicants may discuss service expectations, availability and potential partnership terms with GA5.",
  },
];

export default function PartnersPage() {
  return (
    <>
      {/* INSTALLER PARTNER HERO */}

      <section
        style={{
          backgroundColor: "#0B1F3A",
          color: "#FFFFFF",
        }}
        className="overflow-hidden border-b-4 border-accent px-5 py-12 sm:px-8 sm:py-16"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">

          <div>

            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/80">
              GA5 Installer Partner Program
            </p>

            <div className="mt-4 h-1 w-16 rounded-full bg-accent" />

            <h1 className="mt-5 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Become a GA5
              <span className="block">
                Installer Partner
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              Own an independent tire shop, operate a mobile
              installation business or provide professional
              automotive services? Explore the opportunity
              to grow alongside GA5 Tire & Battery.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

              <a
                href="#partner-application"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-7 py-3 text-sm font-extrabold uppercase text-white transition hover:brightness-90"
              >
                Apply to Become a Partner
              </a>

              <a
                href="#partner-requirements"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white px-7 py-3 text-sm font-extrabold uppercase text-white transition hover:bg-white hover:text-primary"
              >
                View Requirements
              </a>

            </div>

          </div>

          <div className="relative">

            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-accent"
            />

            <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-xl">

              <Image
                src="/images/partners-hero.png"
                alt="Independent automotive professionals discussing a business partnership outside a tire installation shop"
                width={1672}
                height={941}
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />

            </div>

          </div>

        </div>

      </section>

      {/* PARTNER PROGRAM INTRODUCTION */}

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">

        <div className="mx-auto max-w-5xl text-center">

          <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
            Building a Better Installation Network
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent" />

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            GA5 Tire & Battery is developing relationships
            with qualified independent automotive service
            providers to expand access to professional
            tire and battery installation.
          </p>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            Our goal is to connect convenient online
            automotive shopping with dependable local
            installation options through trusted business
            partnerships.
          </p>

        </div>

      </section>

      {/* WHO CAN APPLY */}

      <section
        style={{ backgroundColor: "#F5F7FA" }}
        className="border-y border-primary/10 px-5 py-12 sm:px-8"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-7 border-l-4 border-accent pl-4">

            <h2 className="font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
              Who Can Become a Partner?
            </h2>

            <p className="mt-2 text-sm text-muted sm:text-base">
              We welcome inquiries from qualified independent
              automotive businesses.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {partnerTypes.map((partner) => (

              <article
                key={partner.title}
                className="overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm"
              >

                <div
                  style={{ backgroundColor: "#0B1F3A" }}
                  className="border-b-4 border-accent px-5 py-5"
                >

                  <h3 className="font-display text-lg font-extrabold uppercase text-white">
                    {partner.title}
                  </h3>

                </div>

                <p className="p-6 text-sm leading-relaxed text-muted sm:text-base">
                  {partner.description}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* POTENTIAL PARTNERSHIP BENEFITS */}

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <h2 className="font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
              Why Partner With GA5?
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent" />

          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {partnerBenefits.map((benefit) => (

              <article
                key={benefit.title}
                className="rounded-xl border border-primary/10 border-t-4 border-t-accent bg-white p-6 shadow-sm"
              >

                <h3 className="font-display text-lg font-extrabold uppercase leading-tight text-primary">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>

              </article>

            ))}

          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted sm:text-sm">
            Partnership opportunities depend on business
            qualifications, geographic coverage, customer
            demand and mutually agreed terms. Applications
            do not guarantee approval, referrals or income.
          </p>

        </div>

      </section>

      {/* PARTNER QUALIFICATIONS */}

      <section
        id="partner-requirements"
        style={{
          backgroundColor: "#0B1F3A",
          color: "#FFFFFF",
        }}
        className="scroll-mt-32 border-y-4 border-accent px-5 py-12 sm:px-8 sm:py-16"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">

          <div>

            <h2 className="font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              What We Look For
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
              GA5 is interested in working with dependable
              automotive professionals committed to quality
              workmanship, safe service practices and
              customer satisfaction.
            </p>

          </div>

          <ul className="grid gap-3">

            {[
              "Demonstrated automotive installation experience",
              "Appropriate professional tools and equipment",
              "Applicable business licenses and insurance",
              "Reliable communication and scheduling",
              "Commitment to quality and safe workmanship",
              "Clearly defined geographic service coverage",
            ].map((requirement) => (

              <li
                key={requirement}
                className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/10 px-4 py-4 text-sm font-semibold text-white"
              >

                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent font-extrabold text-white"
                >
                  ✓
                </span>

                {requirement}

              </li>

            ))}

          </ul>

        </div>

      </section>

      {/* APPLICATION PROCESS */}

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">

        <div className="mx-auto max-w-7xl">

          <h2 className="text-center font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
            How to Get Started
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent" />

          <div className="mt-8 grid gap-5 md:grid-cols-3">

            {applicationSteps.map((step) => (

              <article
                key={step.number}
                className="rounded-xl border border-primary/10 bg-white p-6 text-center shadow-sm"
              >

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent font-display text-xl font-extrabold text-white">
                  {step.number}
                </div>

                <h3 className="mt-5 font-display text-lg font-extrabold uppercase text-primary">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* INSTALLER PARTNER APPLICATION */}

      <section
        id="partner-application"
        style={{ backgroundColor: "#F5F7FA" }}
        className="scroll-mt-32 border-t border-primary/10 px-5 py-12 sm:px-8 sm:py-16"
      >

        <div className="mx-auto max-w-3xl">

          <div className="mb-8 border-l-4 border-accent pl-4">

            <h2 className="font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
              Installer Partner Application
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Complete the application to express interest
              in becoming an independent installation
              partner with GA5 Tire & Battery.
            </p>

          </div>

          <PartnerApplicationForm />

        </div>

      </section>

      {/* QUESTIONS ABOUT PARTNERSHIPS */}

      <section
        style={{
          backgroundColor: "#C8102E",
          color: "#FFFFFF",
        }}
        className="px-5 py-10 sm:px-8 sm:py-12"
      >

        <div className="mx-auto max-w-5xl text-center">

          <h2 className="font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
            Have Questions About Partnering With GA5?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            Contact our team to learn more about potential
            business partnership opportunities.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-7 py-3 text-sm font-extrabold text-accent transition hover:bg-slate-100"
          >
            Contact GA5
          </Link>

        </div>

      </section>

    </>
  );
}
