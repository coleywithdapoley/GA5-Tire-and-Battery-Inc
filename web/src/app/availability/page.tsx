import Link from "next/link";
import Image from "next/image";
import { ZipChecker } from "@/components/sections/availability/ZipChecker";
import {
  availabilityCopy,
  inBoxZipsByCity,
} from "@/content/availability";
import { site } from "@/content/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.availability.title,
  description: pageSeo.availability.description,
  path: pageSeo.availability.path,
  keywords: [...pageSeo.availability.keywords],
});

const coverageOptions = [
  {
    title: "Standard Coverage",
    color: "bg-emerald-600",
    detail:
      "Eligible addresses in our eight standard coverage communities have no additional travel charge. Installation and service charges still apply.",
    link: "#communities",
    cta: "Explore Our Communities",
  },
  {
    title: "Address Review",
    color: "bg-amber-500",
    detail:
      "Select areas of Canton and Detroit need an exact address review. We'll check whether your location qualifies for standard service or extended travel.",
    link: "/request",
    cta: "Confirm My Location",
  },
  {
    title: "Extended Travel",
    color: "bg-blue-600",
    detail:
      "We may travel beyond our standard service area for an additional fee. Availability and travel costs depend on your location and appointment.",
    link: "/request",
    cta: "Request a Travel Quote",
  },
  {
    title: "Outside Our Direct Area",
    color: "bg-slate-500",
    detail:
      "Shop tires online nationwide. Ask us about service partners or other local installation resources as we grow our network.",
    link: "/contact",
    cta: "Ask About Installation",
  },
] as const;

const areaQuestions = [
  {
    question: "What is The Box?",
    answer:
      "The Box is GA5's name for our standard local service coverage. We serve eligible street addresses in the eight listed communities with no additional travel charge. ZIP codes help screen your location, but the physical address determines final eligibility.",
  },
  {
    question: "Will GA5 travel outside The Box?",
    answer:
      "Yes, when scheduling and technician availability allow. An additional travel fee may apply. We confirm the total price before your appointment.",
  },
  {
    question: "What if my ZIP code is not listed?",
    answer:
      "You can still contact us. We can check extended travel, potential service partner availability, or other installation resources in your area.",
  },
  {
    question: "Can I get service at home or work?",
    answer:
      "Potentially, at an approved physical address with an appropriate, safe space for service and any required property permission. Final eligibility is confirmed when we review your request. Interstate highway service is not available.",
  },
  {
    question: "Does standard coverage mean free installation?",
    answer:
      "No. Standard coverage means no additional travel charge for eligible addresses. Installation, parts and service charges may still apply unless a specific promotion covers them.",
  },
  {
    question:
      "Can I shop GA5 if mobile installation is unavailable?",
    answer:
      "Yes. GA5 sells tires online with nationwide delivery. Contact us to discuss installation options or battery availability for your location.",
  },
];

type AvailabilityPageProps = {
  searchParams: Promise<{
    zip?: string | string[];
  }>;
};

export default async function AvailabilityPage({
  searchParams,
}: AvailabilityPageProps) {
  const params = await searchParams;

  const initialZip =
    typeof params.zip === "string"
      ? params.zip.trim()
      : "";

  return (
    <div className="bg-white text-slate-900">

      {/* HERO AND ZIP CODE CHECKER */}

      <section className="relative isolate overflow-hidden border-b-8 border-accent bg-primary text-white">

        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(200,16,46,0.25)_0%,_transparent_64%)]"
          aria-hidden="true"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">

          <div>

            <p className="text-sm font-bold uppercase tracking-widest text-red-200">
              {availabilityCopy.eyebrow}
            </p>

            <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {availabilityCopy.title}
            </h1>

            <div className="mt-5 h-1.5 w-20 rounded-full bg-accent" />

            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">
              {availabilityCopy.subtitle}
            </p>

            <div className="mt-8 grid max-w-lg grid-cols-2 gap-3">

              <div className="rounded-2xl border border-white/25 border-t-4 border-t-accent bg-white/10 p-4">

                <p className="text-3xl font-black">
                  {inBoxZipsByCity.length}
                </p>

                <p className="mt-1 text-sm text-white/90">
                  Standard Coverage Communities
                </p>

              </div>

              <div className="rounded-2xl border border-white/25 border-t-4 border-t-accent bg-white/10 p-4">

                <p className="text-lg font-extrabold">
                  Beyond The Box
                </p>

                <p className="mt-1 text-sm text-white/90">
                  Extended Travel May Be Available
                </p>

              </div>

            </div>

          </div>

          <ZipChecker
            key={initialZip}
            initialZip={initialZip}
          />

        </div>

      </section>

      {/* COVERAGE INFORMATION */}

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">

        <h2 className="text-center text-3xl font-black tracking-tight sm:text-4xl">
          How Coverage Works
        </h2>

        <div className="mx-auto mt-4 h-1.5 w-20 rounded-full bg-accent" />

        <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-slate-600">
          Your location helps determine which installation
          options we can offer.
        </p>

        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-start gap-4 rounded-2xl border border-accent/20 border-l-4 border-l-accent bg-accent/5 p-5 sm:flex-row sm:items-center sm:p-6">

          <div className="shrink-0">

            <p className="text-sm font-bold text-primary">
              Standard mobile service fee
            </p>

            <p className="mt-1 font-display text-4xl font-extrabold text-accent">
              $25
            </p>

          </div>

          <p className="text-sm leading-relaxed text-slate-700">
            Applies once per service visit, including inside
            The Box. Eligible standard coverage addresses have
            no additional travel charge. Installation and
            products are priced separately, subject to qualifying
            promotions.
          </p>

        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {coverageOptions.map((option) => (

            <article
              key={option.title}
              className="flex flex-col rounded-2xl border border-slate-200 border-t-4 border-t-accent bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >

              <span
                className={`mb-4 block h-3 w-3 rounded-full ${option.color}`}
                aria-hidden="true"
              />

              <h3 className="text-xl font-extrabold">
                {option.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                {option.detail}
              </p>

              <Link
                href={option.link}
                className="mt-5 text-sm font-bold text-accent hover:underline"
              >
                {option.cta} →
              </Link>

            </article>

          ))}

        </div>

      </section>

      {/* INTERACTIVE CITY DIRECTORY */}

      <section
        id="communities"
        className="scroll-mt-36 border-y border-slate-200 bg-slate-50"
      >

        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

            <div>

              <p className="text-sm font-bold uppercase tracking-widest text-accent">
                The Box · Standard Coverage
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                {availabilityCopy.zipListTitle}
              </h2>

              <div className="mt-4 h-1.5 w-16 rounded-full bg-accent" />

              <p className="mt-4 leading-relaxed text-slate-600">
                {availabilityCopy.zipListIntro} ZIP boundaries
                and city limits can overlap, so we always
                confirm your actual address.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Canton and west Detroit locations are
                reviewed individually. If your community
                isn't listed, contact us to explore your
                installation options.
              </p>

              <a
                href="https://www.google.com/maps/search/Metro+Detroit,+Michigan/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-xl border-2 border-accent bg-white px-5 py-3 text-sm font-bold text-accent hover:bg-accent/5"
              >
                Explore Metro Detroit on Maps ↗
              </a>

              <p className="mt-2 text-xs text-slate-500">
                Geographic reference only; not an official
                GA5 coverage boundary.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              {inBoxZipsByCity.map((group) => (

                <article
                  key={group.city}
                  className="rounded-2xl border border-slate-200 border-l-4 border-l-accent bg-white p-5 shadow-sm"
                >

                  <h3 className="flex items-center gap-2 font-extrabold">

                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-600"
                      aria-hidden="true"
                    />

                    {group.city}

                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2">

                    {group.zips.map((zip) => (

                      <Link
                        key={zip}
                        href={`/availability?zip=${zip}#zip-checker`}
                        className="rounded-lg border border-accent/25 bg-accent/5 px-3 py-2 text-sm font-bold text-accent transition hover:bg-accent hover:text-white"
                        aria-label={`Check ${group.city} ZIP code ${zip}`}
                      >
                        {zip}
                      </Link>

                    ))}

                  </div>

                </article>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* CUSTOMER PHOTO AND LOCATION EDUCATION */}

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-12">

        <div className="relative overflow-hidden rounded-3xl border-b-8 border-accent bg-slate-100">

          <Image
            src="/images/ga5-check-area-customer.png.png"
            alt="Customer checking mobile installation availability on her phone beside her vehicle at home"
            width={1536}
            height={1024}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[3/2] h-auto w-full object-cover"
          />

        </div>

        <div>

          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Your Vehicle's Location Matters.
          </h2>

          <div className="mt-4 h-1.5 w-16 rounded-full bg-accent" />

          <p className="mt-4 leading-relaxed text-slate-600">
            The ZIP code checker is a starting point.
            Before scheduling, GA5 confirms the exact
            physical address and whether the site is
            suitable for mobile service.
          </p>

          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">

            <li className="flex items-start gap-3">

              <span
                aria-hidden="true"
                className="mt-0.5 font-black text-accent"
              >
                ✓
              </span>

              <span>
                Use the ZIP code where the vehicle will
                be serviced, not a billing or P.O. box ZIP.
              </span>

            </li>

            <li className="flex items-start gap-3">

              <span
                aria-hidden="true"
                className="mt-0.5 font-black text-accent"
              >
                ✓
              </span>

              <span>
                Confirm a safe, suitable parking location
                and property permission when required.
              </span>

            </li>

            <li className="flex items-start gap-3">

              <span
                aria-hidden="true"
                className="mt-0.5 font-black text-accent"
              >
                ✓
              </span>

              <span>
                Get your coverage, availability and any
                additional travel fee confirmed before booking.
              </span>

            </li>

          </ul>

          <Link
            href="/request"
            className="mt-6 inline-flex rounded-xl bg-accent px-5 py-3 font-bold text-white hover:bg-accent-dark"
          >
            Confirm My Service Address
          </Link>

        </div>

      </section>

      {/* NATIONWIDE RETAIL AND SERVICE PARTNERS */}

      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">

        <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-accent p-6 text-white sm:p-10 lg:grid-cols-[1fr_auto]">

          <div>

            <h2 className="text-3xl font-black tracking-tight">
              Not in Our Area? You Still Have Options.
            </h2>

            <p className="mt-3 max-w-2xl leading-relaxed text-white/90">
              GA5 is an online tire retailer with nationwide
              tire delivery. We are also building a network
              of installation partners. Contact us to learn
              what resources may be available near you.
            </p>

          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">

            <Link
              href="/shop/tires"
              className="rounded-xl bg-white px-6 py-3 text-center font-bold text-accent hover:bg-slate-50"
            >
              Shop Tires
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-white/60 px-6 py-3 text-center font-bold text-white hover:bg-white/10"
            >
              Ask About Installation
            </Link>

          </div>

        </div>

      </section>

      {/* EMPLOYMENT AND INSTALLER OPPORTUNITIES */}

      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20">

        <div
          style={{
            backgroundColor: "#0B1F3A",
            color: "#FFFFFF",
          }}
          className="flex flex-col items-start justify-between gap-6 rounded-2xl border-l-4 border-accent p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center"
        >

          <div>

            <p className="text-xs font-bold uppercase tracking-widest text-red-300">
              Employment & Independent Partnerships
            </p>

            <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-white">
              Help Us Expand Our Service Coverage
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              Are you an automotive technician, independent
              installer or tire shop owner? Explore employment
              and business partnership opportunities as GA5
              continues to grow.
            </p>

          </div>

          <Link
            href="/partners"
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-lg bg-accent px-6 py-3 text-center text-sm font-extrabold text-white transition hover:brightness-90 sm:w-auto"
          >
            Explore Installer Opportunities →
          </Link>

        </div>

      </section>

      {/* EXPANDABLE COVERAGE QUESTIONS */}

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-16 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">

        <div>

          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Coverage Questions
          </h2>

          <div className="mt-4 h-1.5 w-16 rounded-full bg-accent" />

          <p className="mt-3 text-slate-600">

            Still unsure about your location? Call{" "}

            <a
              href={site.phoneHref}
              className="font-bold text-accent hover:underline"
            >
              {site.phone}
            </a>

            .

          </p>

        </div>

        <div className="space-y-3">

          {areaQuestions.map(({ question, answer }) => (

            <details
              key={question}
              className="group rounded-xl border border-slate-200 bg-white p-4 open:border-accent/40 sm:p-5"
            >

              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">

                {question}

                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-xl leading-none text-white transition group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>

              </summary>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {answer}
              </p>

            </details>

          ))}

        </div>

      </section>

      {/* NEXT STEPS */}

      <section className="border-t-4 border-accent bg-primary text-white">

        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center">

          <div>

            <h2 className="text-2xl font-black tracking-tight">
              Found Your Coverage Option?
            </h2>

            <p className="mt-2 text-white/90">
              Review service pricing or send us a request
              to confirm your appointment.
            </p>

          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

            <Link
              href="/pricing"
              className="rounded-xl border border-white/60 px-6 py-3 text-center font-bold text-white hover:bg-white/10"
            >
              View Service Pricing
            </Link>

            <Link
              href="/request"
              className="rounded-xl bg-accent px-6 py-3 text-center font-bold text-white hover:bg-accent-dark"
            >
              Request Service
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}
