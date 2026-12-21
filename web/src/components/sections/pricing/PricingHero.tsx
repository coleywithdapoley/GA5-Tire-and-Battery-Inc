import Image from "next/image";
import Link from "next/link";

export function PricingHero() {
  return (
    <section
      className="relative w-full overflow-hidden px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      style={{
        background:
          "linear-gradient(115deg, #0B1F3A 0%, #15385D 65%, #174A80 100%)",
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">

        {/* HERO CONTENT */}

        <div>
          <div className="mb-5 h-1 w-16 rounded-full bg-[#C8102E]" />

          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF647D] sm:text-sm">
            Service Pricing
          </p>

          <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Know Your Price{" "}
            <span className="text-white">
              Before We Arrive.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            Transparent pricing for professional mobile tire
            and battery services. Select your service,
            review estimated costs and request an appointment.
          </p>

          {/* SERVICE BENEFITS */}

          <ul className="mt-7 space-y-4">

            {[
              "Transparent installation pricing",
              "Convenient mobile tire and battery services",
              "One standard mobile service fee per visit",
            ].map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 text-sm font-semibold text-white sm:text-base"
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C8102E] text-xs font-bold text-white"
                  aria-hidden="true"
                >
                  ✓
                </span>

                {benefit}
              </li>
            ))}

          </ul>

          {/* ACTION BUTTONS */}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

            <Link
              href="#installation-packages"
              className="inline-flex min-h-14 items-center justify-center rounded-lg bg-[#C8102E] px-6 py-4 text-sm font-extrabold text-white shadow-lg transition-colors hover:bg-[#A80D26]"
            >
              View Installation Prices
            </Link>

            <Link
              href="#price-estimator"
              className="inline-flex min-h-14 items-center justify-center rounded-lg border-2 border-white px-6 py-4 text-sm font-extrabold text-white transition-colors hover:bg-white hover:text-[#0B1F3A]"
            >
              Estimate My Cost
            </Link>

          </div>

          <p className="mt-6 text-sm leading-relaxed text-white/80">
            Mobile installation available in select
            Metro Detroit, Michigan service areas.
          </p>
        </div>

        {/* HERO IMAGE */}

        <div className="relative">

          <div
            className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-2xl bg-[#C8102E] sm:block"
            aria-hidden="true"
          />

          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border-4 border-white/10 shadow-2xl">

            <Image
              src="/images/pricing-hero.png.png.png"
              alt="GA5 mobile tire technician reviewing a service estimate with a customer beside parked vehicles"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />

          </div>

        </div>

      </div>
    </section>
  );
}
