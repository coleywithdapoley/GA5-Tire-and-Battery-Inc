import Image from "next/image";
import Link from "next/link";
import { PartnerApplicationForm } from "@/components/sections/partners/PartnerApplicationForm";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Installer Opportunities & Careers",
  description:
    "Explore current and future employment and independent installation partnership opportunities with GA5 Tire & Battery.",
  path: pageSeo.partners.path,
  keywords: [...pageSeo.partners.keywords],
});

export default function PartnersPage() {
  return (
    <>
      {/* OPPORTUNITIES HERO */}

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
              Employment & Installer Partnerships
            </p>

            <div className="mt-4 h-1 w-16 rounded-full bg-accent" />

            <h1 className="mt-5 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Build Your Future With GA5
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              Whether you're interested in working directly
              for GA5 or partnering with us through your
              independent automotive business, we invite
              you to explore opportunities to grow with us.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

              <a
                href="#partner-application"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-7 py-3 text-sm font-extrabold uppercase text-white transition hover:brightness-90"
              >
                Express Your Interest
              </a>

              <a
                href="#installer-opportunities"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white px-7 py-3 text-sm font-extrabold uppercase text-white transition hover:bg-white hover:text-primary"
              >
                Explore Opportunities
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
                alt="Automotive professionals discussing installation opportunities outside a tire service shop"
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

      {/* EMPLOYMENT AND PARTNERSHIP OPTIONS */}

      <section
        id="installer-opportunities"
        className="scroll-mt-32 bg-white px-5 py-12 sm:px-8 sm:py-16"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <h2 className="font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
              Two Ways to Grow With GA5
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent" />

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              As GA5 continues to develop its automotive
              retail and installation operations, we welcome
              interest from individuals and independent
              automotive businesses.
            </p>

          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">

            {/* EMPLOYMENT OPPORTUNITIES */}

            <article className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-md">

              <div
                style={{ backgroundColor: "#C8102E" }}
                className="px-6 py-5"
              >

                <h3 className="font-display text-xl font-extrabold uppercase text-white">
                  Employment Opportunities
                </h3>

              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">

                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  Interested in joining GA5 directly?
                  Explore potential opportunities within
                  our mobile tire and battery installation
                  operations.
                </p>

                <ul className="mt-6 flex-1 space-y-4">

                  {[
                    "Mobile tire technicians",
                    "Automotive battery technicians",
                    "Roadside service technicians",
                    "Installation assistants",
                    "Individuals interested in developing automotive skills",
                  ].map((item) => (

                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-semibold text-primary"
                    >

                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-extrabold text-white"
                      >
                        ✓
                      </span>

                      {item}

                    </li>

                  ))}

                </ul>

                <p className="mt-6 text-sm leading-relaxed text-muted">
                  You do not need to own an automotive
                  business or service truck to express
                  interest in employment with GA5.
                </p>

                <a
                  href="#partner-application"
                  className="mt-6 rounded-lg bg-accent px-6 py-3 text-center text-sm font-extrabold text-white hover:brightness-90"
                >
                  Express Employment Interest
                </a>

              </div>

            </article>

            {/* INDEPENDENT PARTNERSHIPS */}

            <article className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-md">

              <div
                style={{ backgroundColor: "#0B1F3A" }}
                className="px-6 py-5"
              >

                <h3 className="font-display text-xl font-extrabold uppercase text-white">
                  Independent Installer Partnerships
                </h3>

              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">

                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  Already operate an automotive business?
                  Explore potential business-to-business
                  opportunities as GA5 develops its
                  installation partner network.
                </p>

                <ul className="mt-6 flex-1 space-y-4">

                  {[
                    "Independent mobile installers",
                    "Independent tire shops",
                    "Automotive repair businesses",
                    "Battery service providers",
                    "Other qualified automotive service businesses",
                  ].map((item) => (

                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-semibold text-primary"
                    >

                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-extrabold text-white"
                      >
                        ✓
                      </span>

                      {item}

                    </li>

                  ))}

                </ul>

                <p className="mt-6 text-sm leading-relaxed text-muted">
                  Potential partnership opportunities,
                  service expectations and business
                  qualifications can be discussed after
                  your initial inquiry.
                </p>

                <a
                  href="#partner-application"
                  className="mt-6 rounded-lg bg-primary px-6 py-3 text-center text-sm font-extrabold text-white hover:brightness-110"
                >
                  Explore Independent Partnerships
                </a>

              </div>

            </article>

          </div>

        </div>

      </section>

      {/* SIMPLE APPLICATION PROCESS */}

      <section
        style={{ backgroundColor: "#F5F7FA" }}
        className="border-y border-primary/10 px-5 py-10 sm:px-8 sm:py-14"
      >

        <div className="mx-auto max-w-6xl">

          <h2 className="text-center font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
            Getting Started Is Simple
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">

            {[
              {
                number: "1",
                title: "Express Your Interest",
                description:
                  "Complete a short form and select the type of opportunity you are interested in.",
              },
              {
                number: "2",
                title: "Information Review",
                description:
                  "Our team reviews your information based on current and future business needs.",
              },
              {
                number: "3",
                title: "Discuss Next Steps",
                description:
                  "GA5 may contact you to discuss your background, availability and potential opportunities.",
              },
            ].map((step) => (

              <article
                key={step.number}
                className="rounded-xl border border-primary/10 bg-white p-6 text-center shadow-sm"
              >

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent font-display text-xl font-extrabold text-white">
                  {step.number}
                </div>

                <h3 className="mt-4 font-display text-lg font-extrabold uppercase text-primary">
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

      {/* APPLICATION FORM */}

      <section
        id="partner-application"
        className="scroll-mt-32 bg-white px-5 py-12 sm:px-8 sm:py-16"
      >

        <div className="mx-auto max-w-3xl">

          <div className="mb-7 border-l-4 border-accent pl-4">

            <h2 className="font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
              Tell Us About Yourself
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Complete the short form below to express
              interest in employment or an independent
              partnership with GA5.
            </p>

          </div>

          <PartnerApplicationForm />

        </div>

      </section>

      {/* CONTACT BANNER */}

      <section
        style={{
          backgroundColor: "#C8102E",
          color: "#FFFFFF",
        }}
        className="px-5 py-10 sm:px-8 sm:py-12"
      >

        <div className="mx-auto max-w-4xl text-center">

          <h2 className="font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
            Let's Grow Together
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            Have questions about employment or independent
            business partnership opportunities? Contact
            GA5 to learn more.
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
