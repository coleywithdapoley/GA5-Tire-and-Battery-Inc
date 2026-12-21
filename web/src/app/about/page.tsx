import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: pageSeo.about.title,
    description: pageSeo.about.description,
    path: pageSeo.about.path,
    keywords: [...pageSeo.about.keywords],
  }),
  title: {
    absolute: `${pageSeo.about.title} | ${site.name}`,
  },
};

const customerCommitments = [
  {
    title: "Education Before Purchase",
    description:
      "Understand your product options, compare features and make informed decisions based on your vehicle and budget.",
  },
  {
    title: "Transparent Pricing",
    description:
      "Review product prices, installation rates and applicable service charges before scheduling your service.",
  },
  {
    title: "Quality & Compatibility",
    description:
      "Explore tire and battery options based on your vehicle's requirements and driving needs.",
  },
  {
    title: "Personalized Customer Support",
    description:
      "Get assistance with product selection, ordering, delivery questions and installation arrangements.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ABOUT GA5 HERO */}

      <section
        style={{
          backgroundColor: "#0B1F3A",
          color: "#FFFFFF",
        }}
        className="overflow-hidden border-b-4 border-accent px-5 py-10 sm:px-8 sm:py-14"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">

          <div>

            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/80">
              About GA5 Tire & Battery
            </p>

            <div className="mt-4 h-1 w-16 rounded-full bg-accent" />

            <h1 className="mt-5 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              A Smarter Way to Shop for Tires & Batteries.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              GA5 combines convenient online shopping,
              quality automotive products and professional
              mobile installation in select Metro Detroit
              communities.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

              <Link
                href="/shop/tires"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-7 py-3 text-sm font-extrabold uppercase text-white transition hover:brightness-90"
              >
                Shop Tires
              </Link>

              <Link
                href="/shop/batteries"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white px-7 py-3 text-sm font-bold uppercase text-white transition hover:bg-white hover:text-primary"
              >
                Shop Batteries
              </Link>

            </div>

          </div>

          <div className="overflow-hidden rounded-2xl border border-white/20 bg-white shadow-xl">

            <Image
              src="/images/about-ga5-truck.jpg"
              alt="GA5 Tire and Battery mobile service truck in Detroit, Michigan"
              width={1179}
              height={660}
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="h-auto w-full object-contain"
            />

          </div>

        </div>

      </section>

      {/* COMPANY INTRODUCTION */}

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">

        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">

          <div>

            <p className="text-xs font-extrabold uppercase tracking-widest text-accent">
              Who We Are
            </p>

            <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
              Automotive Shopping Made Simple
            </h2>

            <div className="mt-5 max-w-3xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">

              <p>
                GA5 Tire & Battery Inc. is a veteran-founded
                automotive retailer based in Dearborn,
                Michigan. We offer nationwide tire shopping,
                automotive battery solutions and professional
                mobile installation in select service areas.
              </p>

              <p>
                We believe purchasing tires and batteries
                should be straightforward, informative and
                convenient. Our approach combines online
                shopping, personalized customer support
                and access to installation services.
              </p>

              <p>
                Our goal is to help customers make informed
                purchasing decisions without making the
                process more complicated than it needs to be.
              </p>

            </div>

          </div>

          {/* FOUNDER COMMEMORATIVE PLAQUE */}

          <div
            style={{
              backgroundColor: "#0B1F3A",
              borderColor: "#C8A96B",
              color: "#FFFFFF",
            }}
            className="rounded-xl border-2 p-3 text-center shadow-xl"
          >

            <div
              style={{ borderColor: "#C8A96B" }}
              className="rounded-lg border px-5 py-8"
            >

              <div
                aria-hidden="true"
                style={{ color: "#D6B46A" }}
                className="text-4xl"
              >
                ★
              </div>

              <p
                style={{ color: "#D6B46A" }}
                className="mt-3 text-xs font-extrabold uppercase tracking-widest"
              >
                Proudly Veteran-Founded
              </p>

              <div
                style={{ backgroundColor: "#D6B46A" }}
                className="mx-auto my-5 h-px w-24"
              />

              <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-white">
                Eugene Adams
              </h3>

              <p
                style={{ color: "#D6B46A" }}
                className="mt-2 text-sm font-semibold"
              >
                Honoring Our Founder
              </p>

              <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-white/80">
                Built on the values of service,
                integrity and commitment.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* RETAIL AND MOBILE INSTALLATION */}

      <section
        style={{ backgroundColor: "#F5F7FA" }}
        className="border-y border-primary/10 px-5 py-12 sm:px-8 sm:py-16"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-8 border-l-4 border-accent pl-4">

            <h2 className="font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
              What We Do
            </h2>

            <p className="mt-2 text-sm text-muted sm:text-base">
              Convenient automotive shopping and professional
              installation options.
            </p>

          </div>

          <div className="grid gap-6 lg:grid-cols-2">

            {/* NATIONWIDE TIRE RETAIL */}

            <article className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">

              <div className="relative aspect-video overflow-hidden bg-white">

                <Image
                  src="/images/faq-shopping-tires.png"
                  alt="New passenger vehicle tires and wheels"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />

              </div>

              <div className="h-1 bg-accent" />

              <div className="p-6 sm:p-8">

                <h3 className="font-display text-xl font-extrabold uppercase text-primary sm:text-2xl">
                  Nationwide Automotive Shopping
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Explore tires from leading manufacturers
                  and find options suited to your vehicle,
                  driving preferences and budget.
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Enjoy free nationwide shipping on eligible
                  tire orders. Our team is also available to
                  assist with automotive battery purchases
                  and delivery options.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">

                  <Link
                    href="/shop/tires"
                    className="rounded-lg bg-accent px-5 py-3 text-sm font-extrabold text-white hover:brightness-90"
                  >
                    Explore Tires →
                  </Link>

                  <Link
                    href="/shop/batteries"
                    className="rounded-lg border border-primary/20 px-5 py-3 text-sm font-extrabold text-primary hover:bg-slate-50"
                  >
                    Shop Batteries
                  </Link>

                </div>

              </div>

            </article>

            {/* MOBILE WORKSHOP */}

            <article className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">

              <div className="relative aspect-video overflow-hidden bg-slate-100">

                <Image
                  src="/images/faq-about-ga5.png"
                  alt="Inside the GA5 mobile tire workshop with mounting and balancing equipment"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />

              </div>

              <div className="h-1 bg-accent" />

              <div className="p-6 sm:p-8">

                <h3 className="font-display text-xl font-extrabold uppercase text-primary sm:text-2xl">
                  Professional Mobile Installation
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Our mobile workshop is equipped to provide
                  professional tire mounting, balancing and
                  installation, along with eligible automotive
                  battery services.
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Mobile installation is available in select
                  Metro Detroit communities, allowing customers
                  to schedule service at convenient and
                  suitable locations.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">

                  <Link
                    href="/availability"
                    className="rounded-lg bg-accent px-5 py-3 text-sm font-extrabold text-white hover:brightness-90"
                  >
                    Check Your Area →
                  </Link>

                  <Link
                    href="/pricing"
                    className="rounded-lg border border-primary/20 px-5 py-3 text-sm font-extrabold text-primary hover:bg-slate-50"
                  >
                    Service Pricing
                  </Link>

                </div>

              </div>

            </article>

          </div>

        </div>

      </section>

      {/* CUSTOMER EDUCATION AND COMMITMENT */}

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-accent" />

            <h2 className="font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
              Our Commitment to Our Customers
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Making informed purchasing decisions starts
              with access to helpful information and
              dependable customer support.
            </p>

          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {customerCommitments.map((item) => (

              <article
                key={item.title}
                className="rounded-xl border border-primary/10 border-t-4 border-t-accent bg-white p-6 shadow-sm"
              >

                <h3 className="font-display text-lg font-extrabold uppercase leading-tight text-primary">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

              </article>

            ))}

          </div>

          <div className="mt-8 text-center">

            <Link
              href="/faq"
              className="inline-flex rounded-lg bg-primary px-7 py-3 text-sm font-extrabold text-white transition hover:brightness-110"
            >
              Explore Our Help Center →
            </Link>

          </div>

        </div>

      </section>

      {/* COMPANY VISION AND GROWTH OPPORTUNITIES */}

      <section
        style={{
          backgroundColor: "#0B1F3A",
          color: "#FFFFFF",
        }}
        className="border-t-4 border-accent px-5 py-10 sm:px-8 sm:py-14"
      >

        <div className="mx-auto max-w-4xl text-center">

          <h2 className="font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
            Growing With Our Customers
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            As GA5 continues to grow, our focus remains on
            expanding access to quality automotive products,
            improving customer convenience and developing
            innovative service solutions.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            We also welcome interest from individuals seeking
            employment and independent automotive businesses
            interested in growing with GA5 through installation
            partnership opportunities.
          </p>

          <Link
            href="/partners"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-7 py-3 text-sm font-extrabold text-white transition hover:brightness-90"
          >
            Explore Installer Opportunities →
          </Link>

        </div>

      </section>

      {/* CONTACT AND SHOPPING CTA */}

      <section
        style={{
          backgroundColor: "#C8102E",
          color: "#FFFFFF",
        }}
        className="px-5 py-9 sm:px-8 sm:py-12"
      >

        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-center lg:flex-row lg:justify-between lg:text-left">

          <div>

            <h2 className="font-display text-2xl font-extrabold uppercase text-white">
              Let's Get You Moving
            </h2>

            <p className="mt-2 text-sm text-white/90 sm:text-base">
              Shop online or contact our customer support team.
            </p>

          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

            <Link
              href="/shop/tires"
              className="rounded-lg bg-white px-6 py-3 text-center text-sm font-extrabold text-accent hover:bg-slate-100"
            >
              Shop Tires
            </Link>

            <Link
              href="/contact"
              className="rounded-lg border-2 border-white px-6 py-3 text-center text-sm font-extrabold text-white hover:bg-white hover:text-accent"
            >
              Contact Us
            </Link>

            <a
              href={site.phoneHref}
              style={{ backgroundColor: "#0B1F3A" }}
              className="rounded-lg px-6 py-3 text-center text-sm font-extrabold text-white hover:brightness-110"
            >
              Call {site.phone}
            </a>

          </div>

        </div>

      </section>

    </>
  );
}
