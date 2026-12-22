import Link from "next/link";
import Image from "next/image";
import { OrderRequestForm } from "@/components/sections/shop/OrderRequestForm";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.shopBatteries.title,
  description: pageSeo.shopBatteries.description,
  path: pageSeo.shopBatteries.path,
  keywords: [...pageSeo.shopBatteries.keywords],
});

const batteryTypes = [
  {
    title: "Conventional Automotive Batteries",
    image: "Interstate Battery in Professional Garage.png",
    description:
      "Reliable starting power for everyday driving. Conventional batteries are a practical choice for vehicles designed for standard flooded lead-acid batteries.",
  },
  {
    title: "AGM Batteries",
    image: "AGM Battery in Modern Engine Bay.png",
    description:
      "Absorbent Glass Mat technology supports demanding electrical systems and compatible start-stop vehicles. Always match your vehicle's original battery requirements.",
  },
  {
    title: "Truck & SUV Batteries",
    image: "Mechanic Servicing Pickup Battery.png",
    description:
      "Find dependable starting power for your truck or SUV based on engine size, electrical demands and manufacturer specifications.",
  },
];

const facts = [
  {
    title: "Cold Cranking Amps",
    image: "Cold-Weather Battery Diagnostics.png",
    text: "CCA measures a battery's starting capability at 0°F. Choosing the correct rating is especially important during Michigan winters.",
  },
  {
    title: "Battery Group Size",
    image: "Mechanic Measuring Car Batteries.png",
    text: "Group size determines battery dimensions and terminal placement. The correct battery must fit securely and connect properly.",
  },
  {
    title: "3–5 Year Lifespan",
    image: "Battery Maintenance and Time Reminder.png",
    text: "Battery age is only one factor. Frequent short trips, electrical loads, charging problems and driving conditions can affect useful battery life.",
  },
  {
    title: "Battery Registration",
    image: "Mechanic Diagnosing Car with Tablet.png",
    text: "Certain modern vehicles require electronic battery registration or a battery management system reset after replacement.",
  },
  {
    title: "Battery or Alternator?",
    image: "Testing the Alternator Output.png",
    text: "A charging system problem can drain a healthy battery. Testing can help determine whether the battery or another electrical component is responsible.",
  },
  {
    title: "Battery Recycling",
    image: "Automotive Battery Recycling Facility.png",
    text: "Used lead-acid batteries contain recyclable materials. Ask about applicable core charges and returning your old battery.",
  },
];

const faqs = [
  {
    question: "Does GA5 sell Interstate Batteries?",
    answer:
      "Yes. Interstate Batteries is our featured battery brand. Contact our team to confirm available models, pricing and compatibility with your vehicle.",
  },
  {
    question: "How do I know which battery fits my vehicle?",
    answer:
      "Provide your vehicle year, make, model and engine size if known. Our team can help confirm the appropriate battery group size, terminal arrangement and starting power requirements.",
  },
  {
    question: "What is the difference between AGM and conventional batteries?",
    answer:
      "AGM batteries hold electrolyte in absorbent glass mats, while conventional flooded batteries use liquid electrolyte. AGM technology is often used in vehicles with higher electrical demands.",
  },
  {
    question: "Can I replace an AGM battery with a regular battery?",
    answer:
      "Do not downgrade battery technology without confirming manufacturer requirements. Vehicles designed for AGM batteries may require AGM replacements.",
  },
  {
    question: "Can I purchase a battery without installation?",
    answer:
      "Yes. You can request a battery without mobile installation. Our team will confirm available fulfillment options before you purchase.",
  },
  {
    question: "Can you install a battery at my home or workplace?",
    answer:
      "Mobile battery installation is available in select Metro Detroit areas, subject to vehicle compatibility, location and appointment availability.",
  },
  {
    question: "What is a battery core charge?",
    answer:
      "A core charge is a deposit that may apply when purchasing a replacement battery. Ask about the amount and conditions for returning your old battery.",
  },
  {
    question: "Do Interstate Batteries come with a warranty?",
    answer:
      "Warranty coverage varies by battery model and applicable terms. Our team can confirm the specific warranty before you purchase.",
  },
  {
    question: "How can I check battery pricing and availability?",
    answer:
      "Complete the battery request form with your vehicle information and ZIP code. Our team can confirm pricing, availability and fulfillment options.",
  },
  {
    question: "How do I know whether my battery or alternator is failing?",
    answer:
      "Slow starting, repeated battery discharge and warning lights can have several causes. Battery and charging system testing can help identify the problem.",
  },
];

const navy = "#0B1D35";
const red = "#CF1235";
const gray = "#E3EAF2";

const button =
  "inline-flex min-h-[52px] items-center justify-center rounded-lg px-7 py-4 text-center text-base font-extrabold transition hover:opacity-90";

export default function ShopBatteriesPage() {
  return (
    <div style={{ background: "#FFFFFF", color: navy }}>

      {/* HERO */}
      <section
        style={{ background: navy, color: "#FFFFFF" }}
        className="py-12 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-red-400">
              GA5 Tire &amp; Battery Inc.
            </p>

            <h1 className="mt-4 text-4xl font-extrabold uppercase leading-tight sm:text-5xl lg:text-6xl">
              Shop Automotive
              <span className="block text-red-400">
                Batteries.
              </span>
            </h1>

            <p className="mt-5 text-xl font-semibold">
              Featuring Interstate Batteries
            </p>

            <p className="mt-4 text-lg leading-relaxed text-white/90">
              Shop quality automotive batteries for cars, trucks
              and SUVs. Let our team help you find the right
              replacement battery for your vehicle.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#battery-request"
                className={button}
                style={{ background: red, color: "#FFFFFF" }}
              >
                Find My Battery
              </Link>

              <Link
                href="/availability"
                className={`${button} border-2 border-white`}
                style={{ color: "#FFFFFF" }}
              >
                Check Your Area
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-2xl sm:min-h-[420px]">
            <Image
              src="/images/Golden Sunset Mountain Drive.png"
              alt="Sports car driving along a mountain highway at sunset"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

        </div>
      </section>

      {/* TRUST BANNER */}
      <section
        style={{ background: red, color: "#FFFFFF" }}
        className="py-7"
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-5 text-center sm:grid-cols-3">

          <div>
            <h2 className="text-lg font-extrabold uppercase">
              Quality Batteries
            </h2>
            <p className="mt-1 text-sm">
              Featuring Interstate Batteries
            </p>
          </div>

          <div>
            <h2 className="text-lg font-extrabold uppercase">
              Mobile Installation
            </h2>
            <p className="mt-1 text-sm">
              Available in select Metro Detroit areas
            </p>
          </div>

          <div>
            <h2 className="text-lg font-extrabold uppercase">
              Battery Fitment Assistance
            </h2>
            <p className="mt-1 text-sm">
              Find the right battery for your vehicle
            </p>
          </div>

        </div>
      </section>

      {/* FREE BATTERY INSTALLATION PROMOTION */}
      <section className="px-5 py-8" style={{ background: gray }}>
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 rounded-2xl bg-white p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center" style={{ borderLeft: `6px solid ${red}` }}>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-widest" style={{ color: red }}>Special Offer</p>
            <h2 className="mt-2 text-2xl font-extrabold uppercase sm:text-4xl">Free Battery Installation</h2>
            <p className="mt-3 text-slate-700">With a qualifying battery purchase from GA5. A $25 mobile service fee applies in eligible local service areas. Additional travel charges may apply outside the standard service area.</p>
          </div>
          <Link href="#battery-request" className={`${button} w-full shrink-0 sm:w-auto`} style={{ background: red, color: "#FFFFFF" }}>
            Request My Battery
          </Link>
        </div>
      </section>

      {/* ORDER REQUEST */}
      <section
        id="battery-request"
        className="scroll-mt-32 px-5 py-8 lg:py-12"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2">

          <div className="order-2 lg:order-1">
            <p
              style={{ color: red }}
              className="font-bold uppercase tracking-widest"
            >
              Let's Get You Powered Up
            </p>

            <h2 className="mt-4 text-4xl font-extrabold uppercase sm:text-5xl">
              Find Your Battery
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Not sure which battery you need? Tell us about
              your vehicle and our team can help confirm
              the correct battery, pricing and availability.
            </p>

            <div
              style={{ background: navy, color: "#FFFFFF" }}
              className="mt-8 rounded-2xl p-7"
            >
              <h3 className="text-2xl font-extrabold">
                How It Works
              </h3>

              <div className="mt-6 space-y-5">
                <p>01. Submit your vehicle information.</p>
                <p>02. We confirm battery compatibility.</p>
                <p>03. Review pricing and availability.</p>
                <p>04. Arrange your purchase and eligible installation or fulfillment.</p>
              </div>
            </div>

            <p className="mt-6 text-slate-600">
              Prefer to speak with someone?
            </p>

            <a
              href="tel:+12484297615"
              style={{ color: red }}
              className="mt-2 inline-block text-2xl font-extrabold"
            >
              (248) 429-7615
            </a>
          </div>

          <div className="order-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-8 lg:order-2">
            <OrderRequestForm kind="battery" />
          </div>

        </div>
      </section>

      {/* FEATURED BRAND */}
      <section className="px-5 py-14 lg:py-20">
        <div className="mx-auto max-w-5xl text-center">

          <p
            style={{ color: red }}
            className="text-sm font-extrabold uppercase tracking-widest"
          >
            Our Featured Battery Brand
          </p>

          <h2 className="mt-3 text-3xl font-extrabold uppercase sm:text-5xl">
            Power Your Vehicle With Interstate
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">
            Your battery powers more than your engine. From
            starting your vehicle to supporting its electrical
            systems, choosing the right battery matters.
            GA5 offers Interstate battery options based on
            your vehicle's requirements and product availability.
          </p>

          <Link
            href="#battery-request"
            className={`${button} mt-7`}
            style={{ background: red, color: "#FFFFFF" }}
          >
            Request Pricing &amp; Availability
          </Link>

        </div>
      </section>

      {/* BATTERY CATEGORIES */}
      <section
        style={{ background: gray }}
        className="px-5 py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold uppercase sm:text-4xl">
              Find the Right Type of Battery
            </h2>

            <p className="mt-3 text-lg text-slate-600">
              Different vehicles require different battery
              technology and starting power.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {batteryTypes.map((battery) => (
              <article
                key={battery.title}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md"
              >
                <div className="relative h-60">
                  <Image
                    src={`/images/${battery.image}`}
                    alt={battery.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-extrabold">
                    {battery.title}
                  </h3>

                  <p className="mb-6 mt-4 leading-relaxed text-slate-600">
                    {battery.description}
                  </p>

                  <Link
                    href="#battery-request"
                    className={`${button} mt-auto w-full`}
                    style={{ background: navy, color: "#FFFFFF" }}
                  >
                    Find My Battery
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-slate-600">
            Images are illustrative. Specific battery models
            and availability are confirmed before purchase.
          </p>

        </div>
      </section>

      {/* MOBILE INSTALLATION */}
      <section
        style={{ background: navy, color: "#FFFFFF" }}
        className="px-5 py-14 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

          <div className="relative min-h-[320px] overflow-hidden rounded-2xl sm:min-h-[420px]">
            <Image
              src="/images/GA5 Mechanic Servicing Car Battery.png"
              alt="Illustration of a GA5 technician servicing a car battery beside the mobile service truck"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="font-bold uppercase tracking-widest text-red-400">
              Convenient Mobile Installation
            </p>

            <h2 className="mt-4 text-3xl font-extrabold uppercase sm:text-5xl">
              We Bring the Battery to You.
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-white/90">
              Skip the inconvenience of arranging a trip
              to a repair shop. Purchase a compatible battery
              and request mobile installation at your home
              or workplace in eligible service areas.
            </p>

            <div className="mt-6 space-y-3 text-lg font-semibold">
              <p>✓ Convenient appointment scheduling</p>
              <p>✓ Battery fitment assistance</p>
              <p>✓ Home or workplace installation</p>
              <p>✓ Select Metro Detroit service areas</p>
            </div>

            <Link
              href="/availability"
              className={`${button} mt-8`}
              style={{ background: red, color: "#FFFFFF" }}
            >
              Check Installation Availability
            </Link>
          </div>

        </div>
      </section>

      {/* BATTERY WARNING SIGNS */}
      <section className="px-5 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p
              style={{ color: red }}
              className="font-bold uppercase tracking-widest"
            >
              Know the Warning Signs
            </p>

            <h2 className="mt-3 text-3xl font-extrabold uppercase sm:text-4xl">
              Is Your Battery Trying to Tell You Something?
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {[
              {
                title: "Slow Engine Starting",
                image: "Woman Starting Car in Modern Interior.png",
                text: "Your engine takes longer than usual to turn over.",
              },
              {
                title: "Frequent Jump-Starts",
                image: "Car Batteries Connected for a Jump Start.png",
                text: "Your vehicle repeatedly needs assistance to start.",
              },
              {
                title: "Electrical Problems",
                image: "Dusk SUV Electrical Diagnostics.png",
                text: "Lights or electrical accessories behave unusually.",
              },
              {
                title: "Battery Warning Light",
                image: "Illuminated Red Battery Warning Icon.png",
                text: "Your dashboard indicates a possible charging system issue.",
              },
              {
                title: "Corroded Terminals",
                image: "Corroded Battery Terminal Close-Up.png",
                text: "Visible buildup around battery connections may interfere with electrical contact.",
              },
              {
                title: "Aging Battery",
                image: "Worn Car Battery on Garage Workbench.png",
                text: "An older battery may benefit from testing before it fails unexpectedly.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                style={{ borderTop: `5px solid ${red}` }}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={`/images/${item.image}`}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                <h3 className="text-xl font-extrabold">
                  {item.title}
                </h3>

                <p className="mt-3 leading-relaxed text-slate-600">
                  {item.text}
                </p>
                </div>
              </div>
            ))}

          </div>

          <p className="mx-auto mt-7 max-w-3xl text-center text-sm text-slate-600">
            These symptoms do not always mean your battery
            needs replacement. Battery and charging system
            testing can help determine the cause.
          </p>

        </div>
      </section>

      {/* BATTERY EDUCATION */}
      <section
        style={{ background: gray }}
        className="px-5 py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p
              style={{ color: red }}
              className="font-extrabold uppercase tracking-widest"
            >
              The GA5 Battery Buying Guide
            </p>

            <h2 className="mt-3 text-4xl font-extrabold uppercase sm:text-5xl">
              Did You Know?
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              A little battery knowledge can help you make
              a smarter purchase.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {facts.map((fact, index) => (
              <article
                key={fact.title}
                className="overflow-hidden rounded-xl bg-white shadow-sm"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={`/images/${fact.image}`}
                    alt={fact.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                <div
                  style={{ color: red }}
                  className="text-4xl font-extrabold"
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="mt-4 text-2xl font-extrabold">
                  {fact.title}
                </h3>

                <p className="mt-3 leading-relaxed text-slate-600">
                  {fact.text}
                </p>
                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        style={{ background: navy, color: "#FFFFFF" }}
        className="px-5 py-14 lg:py-20"
      >
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-red-400">
              Battery Help Center
            </p>

            <h2 className="mt-3 text-3xl font-extrabold uppercase sm:text-4xl">
              Frequently Asked Battery Questions
            </h2>
          </div>

          <div className="space-y-4">

            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-white/20 bg-white/5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-bold sm:p-6">
                  {faq.question}

                  <span className="text-2xl text-red-400 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="px-5 pb-6 leading-relaxed text-white/85 sm:px-6">
                  {faq.answer}
                </p>
              </details>
            ))}

          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section
        style={{ background: red, color: "#FFFFFF" }}
        className="px-5 py-14 text-center"
      >
        <div className="mx-auto max-w-4xl">

          <h2 className="text-3xl font-extrabold uppercase sm:text-4xl">
            Dependable Power Starts Here.
          </h2>

          <p className="mt-4 text-lg">
            Let GA5 help you find the right battery for
            your vehicle and your everyday driving needs.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-4">

            <Link
              href="#battery-request"
              className={button}
              style={{ background: "#FFFFFF", color: red }}
            >
              Find Your Battery Today
            </Link>

            <a
              href="tel:+12484297615"
              className={`${button} border-2 border-white`}
              style={{ color: "#FFFFFF" }}
            >
              Call GA5
            </a>

          </div>
        </div>
      </section>

    </div>
  );
}
