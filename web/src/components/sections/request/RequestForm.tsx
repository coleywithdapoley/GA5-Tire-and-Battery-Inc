import Link from "next/link";
import { RequestForm } from "@/components/sections/request/RequestForm";
import { RequestWhatNext } from "@/components/sections/request/RequestWhatNext";
import { site } from "@/content/site";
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

      {/* REQUEST SERVICE HERO */}

      <section className="bg-[#082747] text-white"><div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        <div className="grid items-center gap-5 lg:grid-cols-2 lg:gap-8">

          <div>

            <p className="text-sm font-bold uppercase tracking-widest text-red-300">
              Let's Get You Scheduled
            </p>

            <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Professional Service
              <span className="block text-red-300">
                Starts Here.
              </span>
            </h1>

            <div className="mt-5 h-1.5 w-20 rounded-full bg-accent" />

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              Tell us what your vehicle needs, check
              service availability and request an
              appointment. Our team will confirm pricing
              and coordinate your service.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Link
                href="#service-request"
                className="inline-flex min-h-14 items-center justify-center rounded-lg bg-accent px-6 py-4 text-center text-sm font-bold text-white transition-colors hover:bg-accent-dark"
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

            <p className="mt-5 text-sm text-white/80">
              Mobile service available in select
              Metro Detroit, Michigan communities.
            </p>

          </div>

          <div className="overflow-hidden rounded-2xl border-b-8 border-accent shadow-lg">

            <img
              src="/images/Friendly%20Tablet%20Consultation%20by%20the%20Driveway.png"
              alt="Professional mobile service technician reviewing appointment information with a customer at her home"
              className="aspect-[16/10] w-full object-cover"
              fetchPriority="high"
            />

          </div>

        </div>

      </div></section>

      {/* BOOKING INFORMATION STRIP */}

      <section className="bg-[#D71930]"><div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">

        <div className="grid gap-4 px-4 py-2 text-center text-white sm:grid-cols-3">

          <div className="sm:border-r sm:border-white/30 sm:px-4">

            <p className="font-display text-lg font-extrabold uppercase">
              No Payment Required
            </p>

            <p className="mt-2 text-sm text-white/90">
              Submit your service request first.
            </p>

          </div>

          <div className="sm:border-r sm:border-white/30 sm:px-4">

            <p className="font-display text-lg font-extrabold uppercase">
              Transparent Pricing
            </p>

            <p className="mt-2 text-sm text-white/90">
              Confirm your costs before service.
            </p>

          </div>

          <div className="sm:px-4">

            <p className="font-display text-lg font-extrabold uppercase">
              Convenient Scheduling
            </p>

            <p className="mt-2 text-sm text-white/90">
              Coordinate an appointment with our team.
            </p>

          </div>

        </div>

      </div></section>

      {/* SERVICE REQUEST FORM */}

      <div
        id="service-request"
        className="scroll-mt-36 bg-[#082747]"
      >

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

          <div className="mb-5 max-w-3xl">

            <h2 className="font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
              Request Your Appointment
            </h2>

            <div className="mt-4 h-1.5 w-16 rounded-full bg-accent" />

            <p className="mt-4 text-base leading-relaxed text-white/90">
              Complete the following steps to help our team
              understand your vehicle, service needs and
              appointment preferences.
            </p>

          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">

            {/* INTERACTIVE REQUEST FORM */}

            <div className="min-w-0 rounded-2xl bg-white p-3 shadow-md sm:p-5">

              <RequestForm
                initialService={initialService}
                initialQuantity={initialQuantity}
                initialZip={initialZip}
                initialSource={initialSource}
              />

            </div>

            {/* CUSTOMER INFORMATION PANEL */}

            <aside className="space-y-4">

              <div className="rounded-2xl border-t-4 border-accent bg-white p-6 text-[#082747] shadow-sm sm:p-8">

                <h3 className="font-display text-2xl font-extrabold uppercase">
                  Before You Get Started
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#082747]">
                  Have the following information ready
                  when completing your service request.
                </p>

                <ul className="mt-5 space-y-4 text-sm leading-relaxed">

                  {[
                    "Vehicle year, make and model",
                    "Type of service needed",
                    "Tire size, if applicable",
                    "Physical service address",
                    "Preferred appointment date",
                    "Current contact information",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                        ✓
                      </span>

                      <span>{item}</span>
                    </li>
                  ))}

                </ul>

              </div>

              {/* MOBILE SERVICE FEE */}

              <div className="rounded-2xl border border-primary/10 border-l-4 border-l-accent bg-white p-6 shadow-sm">

                <h3 className="font-display text-xl font-extrabold uppercase text-primary">
                  Mobile Service Fee
                </h3>

                <p className="mt-3 font-display text-5xl font-extrabold text-accent">
                  $25
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Applies once per visit within our standard
                  service area, not per tire or individual
                  service.
                </p>

                <p className="mt-3 text-sm font-semibold text-primary">
                  Additional travel charges may apply.
                </p>

                <Link
                  href="/pricing#price-estimator"
                  className="mt-5 flex min-h-12 w-full items-center justify-center rounded-lg border-2 border-accent px-5 py-3 text-center text-sm font-bold text-accent hover:bg-accent/5"
                >
                  View Pricing Estimator
                </Link>

              </div>

            </aside>

          </div>

        </div>
      </div>
      <section className="bg-white"><div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <h2 className="mb-5 text-center font-display text-3xl font-extrabold uppercase text-[#082747]">Installation Specials</h2>
          <div className="grid items-stretch gap-5 md:grid-cols-2">
              {/* BATTERY INSTALLATION PROMOTION */}

              <div className="overflow-hidden rounded-2xl border border-primary/10 bg-[#082747] text-white shadow-sm">

                <div className="bg-accent px-5 py-3 text-center text-xs font-extrabold uppercase tracking-widest text-white">
                  GA5 Special Offer
                </div>

                <img
                  src="/images/pricing-battery-promo.png"
                  alt="Professional automotive battery installation"
                  className="aspect-[16/9] w-full object-cover"
                  loading="lazy"
                />

                <div className="p-6">

                  <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                    Free Battery Installation
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/90">
                    Receive free standard battery installation
                    with a qualifying battery purchased through GA5,
                    including Interstate Batteries.
                  </p>

                  <div className="mt-5 rounded-xl bg-white/10 p-4">

                    <div className="flex items-center justify-between gap-3 text-sm">

                      <span className="text-white/90">
                        Installation
                      </span>

                      <span className="font-bold text-red-300">
                        FREE
                      </span>

                    </div>

                    <div className="mt-2 flex items-center justify-between gap-3 text-sm">

                      <span className="text-white/90">
                        Mobile service fee
                      </span>

                      <span className="font-bold text-white">
                        $25
                      </span>

                    </div>

                    <div className="mt-3 border-t border-accent/20 pt-3">

                      <p className="text-xs font-semibold text-white/90">
                        Starting service total
                      </p>

                      <p className="mt-1 font-display text-3xl font-extrabold text-red-300">
                        $25
                      </p>

                    </div>

                  </div>

                  <p className="mt-4 text-sm font-bold text-white">
                    Battery sold separately.
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-white/90">
                    Qualifying battery purchased through GA5 required.
                    Additional travel or specialty service
                    charges may apply.
                  </p>

                  <Link
                    href="/shop/batteries"
                    className="mt-5 flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-dark"
                  >
                    Shop Batteries
                  </Link>

                </div>

              </div>

              {/* FOUR-TIRE INSTALLATION PROMOTION */}

              <div className="rounded-2xl border border-primary/10 border-t-4 border-t-[#082747] bg-[#D71930] p-6 text-white shadow-sm">

                <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                  Four-Tire Installation
                </h3>

                <p className="mt-3 font-display text-5xl font-extrabold text-white">
                  $100
                </p>

                <p className="mt-2 text-sm text-white/90">
                  Standard mounting, balancing and
                  installation of four tires.
                </p>

                <p className="mt-4 font-bold text-white">
                  + $25 mobile service fee
                </p>

                <p className="mt-2 text-lg font-extrabold text-white">
                  $125 starting service total
                </p>

                <p className="mt-3 text-sm font-bold text-white">
                  Tires sold separately.
                </p>

                <p className="mt-2 text-xs text-white/90">
                  Additional travel or specialty service
                  charges may apply.
                </p>

                <Link
                  href="/request?service=mount-balance&quantity=4#service-request"
                  className="mt-5 flex min-h-12 w-full items-center justify-center rounded-lg bg-white px-5 py-3 text-center text-sm font-bold text-[#D71930] hover:bg-white/90"
                >
                  Request Four-Tire Installation
                </Link>

              </div>

          </div>

        </div></section>

      {/* APPOINTMENT PROCESS, PREPARATION AND FAQ */}

      <div className="bg-white">
        <RequestWhatNext />
      </div>

      {/* FINAL CUSTOMER ASSISTANCE */}

      <section className="bg-[#D71930]"><div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        <div className="px-6 py-6 text-center text-white sm:py-8">

          <h2 className="font-display text-3xl font-extrabold uppercase sm:text-4xl">
            Need Immediate Assistance?
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-white" />

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95">
            Experiencing a flat tire, dead battery or
            vehicle lockout? Contact our team directly
            to check technician availability.
          </p>

          <a
            href={site.phoneHref}
            className="mt-7 inline-flex min-h-14 items-center justify-center rounded-lg bg-white px-8 py-4 text-lg font-extrabold text-accent transition-colors hover:bg-white/90"
          >
            Call {site.phone}
          </a>

          <p className="mt-4 text-sm text-white/90">
            8 AM – 8 PM, Seven Days a Week
          </p>

        </div>

      </div></section>
    </>
  );
}
