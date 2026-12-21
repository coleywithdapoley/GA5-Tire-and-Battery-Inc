import Link from "next/link";
import { RequestForm } from "@/components/sections/request/RequestForm";
import { RequestWhatNext } from "@/components/sections/request/RequestWhatNext";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.request.title,
  description: pageSeo.request.description,
  path: pageSeo.request.path,
  keywords: [...pageSeo.request.keywords],
});

type RequestPageProps = {
  searchParams: Promise<{
    service?: string;
    quantity?: string;
    zip?: string;
    source?: string;
  }>;
};

export default async function RequestPage({
  searchParams,
}: RequestPageProps) {
  const params = await searchParams;

  const initialService =
    typeof params.service === "string"
      ? params.service.trim()
      : "";

  const initialQuantity =
    typeof params.quantity === "string" &&
    ["1", "2", "3", "4"].includes(params.quantity)
      ? params.quantity
      : "";

  const initialZip =
    typeof params.zip === "string" &&
    /^\d{5}$/.test(params.zip)
      ? params.zip
      : "";

  const initialSource =
    typeof params.source === "string" &&
    ["ga5", "third-party"].includes(params.source)
      ? params.source
      : "";

  return (
    <>
      {/* NEW REQUEST SERVICE HERO */}

      <Section className="bg-surface-muted py-10 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Let's Get You Scheduled
            </p>

            <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Professional Service Starts Here.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Tell us what your vehicle needs, check
              service availability and request an
              appointment. Our team will confirm pricing
              and coordinate your service.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#service-request"
                className="inline-flex min-h-14 items-center justify-center rounded-lg bg-accent px-6 py-4 text-center text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                Start My Service Request
              </Link>

              <Link
                href="/pricing"
                className="inline-flex min-h-14 items-center justify-center rounded-lg border-2 border-primary bg-white px-6 py-4 text-center text-sm font-bold text-primary hover:bg-primary/5"
              >
                View Service Pricing
              </Link>
            </div>

            <p className="mt-5 text-sm text-muted">
              Serving select Metro Detroit, Michigan
              communities.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="/images/Friendly%20Tablet%20Consultation%20by%20the%20Driveway.png"
              alt="Professional mobile service technician reviewing appointment information with a customer at her home"
              className="aspect-[16/10] w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </Section>

      {/* BOOKING INFORMATION STRIP */}

      <Section className="bg-primary py-6">
        <div className="grid gap-6 text-center text-white sm:grid-cols-3">
          <div>
            <p className="text-lg font-bold">
              No Payment Required to Request
            </p>
            <p className="mt-1 text-sm text-white/80">
              Submit your service needs first.
            </p>
          </div>

          <div>
            <p className="text-lg font-bold">
              Transparent Pricing
            </p>
            <p className="mt-1 text-sm text-white/80">
              Confirm your costs before service.
            </p>
          </div>

          <div>
            <p className="text-lg font-bold">
              Convenient Scheduling
            </p>
            <p className="mt-1 text-sm text-white/80">
              Coordinate an appointment with our team.
            </p>
          </div>
        </div>
      </Section>

      {/* SERVICE REQUEST FORM */}

      <div
        id="service-request"
        className="scroll-mt-28"
      >
        <Section className="py-12 sm:py-16">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Request an Appointment
            </p>

            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase text-primary sm:text-4xl">
              Let's Take Care of Your Vehicle
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted">
              Complete your service request with as much
              information as possible so our team can
              assist you efficiently.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">

            {/* EXISTING FORM */}

            <div className="min-w-0">
              <RequestForm
                initialService={initialService}
                initialQuantity={initialQuantity}
                initialZip={initialZip}
                initialSource={initialSource}
              />
            </div>

            {/* CUSTOMER INFORMATION PANEL */}

            <aside className="space-y-6">

              <div className="rounded-2xl bg-primary p-6 text-white sm:p-8">
                <h3 className="font-display text-2xl font-extrabold uppercase">
                  Before You Get Started
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-white/90">
                  Having the following information ready
                  will help us review your request.
                </p>

                <ul className="mt-5 space-y-4 text-sm leading-relaxed">
                  <li>✓ Vehicle year, make and model</li>
                  <li>✓ Type of service needed</li>
                  <li>✓ Tire size, if applicable</li>
                  <li>✓ Physical service address</li>
                  <li>✓ Preferred appointment date</li>
                  <li>✓ Current contact information</li>
                </ul>
              </div>

              {/* PRICING INFORMATION */}

              <div className="rounded-2xl border border-primary/10 bg-surface-muted p-6">
                <h3 className="font-display text-xl font-extrabold uppercase text-primary">
                  Know Your Service Costs
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Review installation packages and use
                  our interactive pricing estimator
                  before requesting service.
                </p>

                <div className="mt-5 border-y border-primary/10 py-4">
                  <p className="text-sm text-muted">
                    Standard mobile service fee
                  </p>

                  <p className="mt-1 font-display text-4xl font-extrabold text-primary">
                    $25
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Applies once per visit within our
                    standard service area. Additional
                    travel charges may apply.
                  </p>
                </div>

                <Link
                  href="/pricing#price-estimator"
                  className="mt-5 flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-5 py-3 text-center text-sm font-bold text-white"
                >
                  Estimate My Service Cost
                </Link>
              </div>

              {/* BATTERY PROMOTION */}

              <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
                <img
                  src="/images/pricing-battery-promo.png"
                  alt="Professional automotive battery installation"
                  className="aspect-[16/9] w-full object-cover"
                />

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">
                    Special Offer
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-primary">
                    Free Battery Installation
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Receive free standard battery
                    installation with a qualifying
                    battery purchase from GA5.
                  </p>

                  <p className="mt-3 text-sm font-bold text-primary">
                    $25 mobile service fee applies.
                    Battery sold separately.
                  </p>

                  <Link
                    href="/shop/batteries"
                    className="mt-5 flex min-h-12 w-full items-center justify-center rounded-lg border border-primary/20 px-5 py-3 text-sm font-bold text-primary hover:bg-surface-muted"
                  >
                    Shop Batteries
                  </Link>
                </div>
              </div>

              {/* CUSTOMER SUPPORT */}

              <div className="rounded-2xl border border-primary/10 bg-white p-6">
                <h3 className="font-display text-xl font-extrabold uppercase text-primary">
                  Need Help With Your Request?
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Our team can assist with service
                  selection, product questions,
                  pricing and appointment availability.
                </p>

                <a
                  href={site.phoneHref}
                  className="mt-4 block text-2xl font-extrabold text-primary"
                >
                  {site.phone}
                </a>

                <p className="mt-2 text-sm text-muted">
                  8 AM – 8 PM, Seven Days a Week
                </p>
              </div>
            </aside>
          </div>
        </Section>
      </div>

      {/* WHAT HAPPENS NEXT */}

      <RequestWhatNext />

      {/* IMMEDIATE ASSISTANCE */}

      <Section className="py-10 sm:py-16">
        <div className="rounded-2xl bg-primary px-6 py-10 text-center text-white sm:p-12">
          <h2 className="font-display text-3xl font-extrabold uppercase sm:text-4xl">
            Need Immediate Assistance?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90">
            If you are experiencing a flat tire,
            dead battery or vehicle lockout, contact
            our team directly to check technician
            availability.
          </p>

          <a
            href={site.phoneHref}
            className="mt-6 inline-flex min-h-14 items-center justify-center rounded-lg bg-accent px-8 py-4 text-lg font-bold text-white"
          >
            Call {site.phone}
          </a>

          <p className="mt-4 text-sm text-white/80">
            Available 8 AM – 8 PM, Seven Days a Week
          </p>
        </div>
      </Section>
    </>
  );
}
