import Link from "next/link";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function ServiceAreaSection() {
  return (
    <Section className="py-8 sm:py-12">

      <div className="mx-auto max-w-7xl">

        {/* SERVICE AREA INTRODUCTION */}

        <div className="mb-7 border-l-4 border-accent pl-4">

          <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
            Our Standard Service Area
          </h2>

          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            GA5 provides professional mobile tire and battery
            installation throughout select Metro Detroit
            communities. Our standard coverage area is
            referred to as The Box.
          </p>

        </div>

        {/* COVERAGE CITIES */}

        <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">

          <div
            style={{ backgroundColor: "#0B1F3A" }}
            className="border-b-4 border-accent px-5 py-4 text-white sm:px-7"
          >

            <h3 className="font-display text-lg font-extrabold uppercase text-white sm:text-xl">
              Standard Coverage Communities
            </h3>

          </div>

          <div className="p-4 sm:p-7">

            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">

              {site.serviceAreaCities.map((city) => (

                <li
                  key={city}
                  className="flex items-center gap-3 rounded-lg border border-primary/10 bg-slate-50 px-3 py-3 text-xs font-bold text-primary sm:px-4 sm:py-4 sm:text-sm"
                >

                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-extrabold text-white"
                  >
                    ✓
                  </span>

                  <span>{city}</span>

                </li>

              ))}

            </ul>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              Coverage may vary by exact address.
              Use our ZIP code checker to confirm
              service availability before requesting
              an appointment.
            </p>

          </div>

        </div>

        {/* EXTENDED COVERAGE INFORMATION */}

        <div className="mt-6 grid gap-4 md:grid-cols-2">

          <div className="rounded-xl border border-primary/10 border-l-4 border-l-accent bg-white p-5 shadow-sm sm:p-6">

            <h3 className="font-display text-lg font-extrabold uppercase text-primary">
              Inside Our Standard Area
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              Standard mobile service rates apply to
              eligible locations within our coverage area.
              Appointments are subject to technician
              and product availability.
            </p>

            <Link
              href="/pricing"
              className="mt-4 inline-block text-sm font-extrabold text-accent hover:underline"
            >
              View Service Pricing →
            </Link>

          </div>

          <div className="rounded-xl border border-primary/10 border-l-4 border-l-accent bg-white p-5 shadow-sm sm:p-6">

            <h3 className="font-display text-lg font-extrabold uppercase text-primary">
              Outside Our Standard Area
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              Extended mobile installation may be available
              depending on your location and service needs.
              Additional travel charges may apply.
            </p>

            <Link
              href="/availability"
              className="mt-4 inline-block text-sm font-extrabold text-accent hover:underline"
            >
              Check Your ZIP Code →
            </Link>

          </div>

        </div>

        {/* RETAIL COVERAGE REMINDER */}

        <div
          style={{ backgroundColor: "#C8102E" }}
          className="mt-6 rounded-xl px-5 py-6 text-center text-white sm:px-8"
        >

          <h3 className="font-display text-lg font-extrabold uppercase text-white sm:text-xl">
            Outside Michigan? You Can Still Shop With GA5.
          </h3>

          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-white/90">
            Our mobile installation coverage does not limit
            your ability to shop for tires online. Free
            nationwide shipping is available on eligible
            tire orders.
          </p>

          <Link
            href="/shop/tires"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-extrabold text-accent transition hover:bg-slate-100"
          >
            Shop Tires Nationwide
          </Link>

        </div>

      </div>

    </Section>
  );
}
