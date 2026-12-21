import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.services.title,
  description: pageSeo.services.description,
  path: pageSeo.services.path,
  keywords: [...pageSeo.services.keywords],
});

const navy = "#082747";
const red = "#D71930";

const primaryButton =
  "inline-flex min-h-[50px] items-center justify-center rounded-md bg-[#D71930] px-6 py-3 text-center font-bold text-white transition hover:bg-red-700";

const secondaryButton =
  "inline-flex min-h-[50px] items-center justify-center rounded-md border-2 border-current px-6 py-3 text-center font-bold transition hover:opacity-80";

const services = [
  {
    id: "mount-balance",
    title: "Mobile Tire Installation",
    image: "tire-mounting.png",
    description:
      "Professional mounting and installation of compatible tires at your location. Purchase your tires from GA5 or bring your own.",
  },
  {
    id: "mount-balance",
    title: "Wheel Balancing",
    image: "wheel-balancing.png",
    description:
      "Proper wheel balancing helps reduce vibration, improve ride comfort and promote even tire wear.",
  },
  {
    id: "tire-repair",
    title: "Professional Tire Repair",
    image: "tire-repair.png",
    description:
      "We inspect damaged tires and perform repairs when the location and condition of the damage meet safe repair standards.",
  },
  {
    id: "general",
    title: "Tire Rotation",
    image: "tire-rotation.png",
    description:
      "Regular tire rotations help promote even tread wear and extend the useful life of your tires.",
  },
  {
    id: "general",
    title: "TPMS Service",
    image: "tpms-service.png",
    description:
      "Tire pressure monitoring system inspection and eligible sensor replacement to help keep your vehicle informed of tire pressure.",
  },
  {
    id: "batteries",
    title: "Battery Installation",
    image: "battery-installation.png",
    description:
      "Convenient automotive battery replacement at your home or workplace, subject to vehicle compatibility.",
  },
  {
    id: "batteries",
    title: "Battery Testing",
    image: "battery-testing.png",
    description:
      "Find out whether your battery may need replacement or if further electrical system testing is recommended.",
  },
  {
    id: "jump-starts",
    title: "Battery Jump-Start",
    image: "Car Batteries Connected for a Jump Start.png",
    description:
      "Assistance with a discharged battery when your vehicle will not start, subject to technician availability.",
  },
  {
    id: "tire-change",
    title: "Spare Tire Installation",
    image: "service-tire-change.jpg",
    description:
      "Professional installation of your usable spare tire when you experience a flat or damaged tire.",
  },
  {
    id: "fuel-delivery",
    title: "Emergency Fuel Delivery",
    image: "fuel-delivery.png",
    description:
      "Limited local fuel delivery assistance when your vehicle runs out of fuel.",
  },
  {
    id: "lockouts",
    title: "Vehicle Lockout Assistance",
    image: "vehicle-lockout.png",
    description:
      "Assistance when your keys are locked inside your vehicle, subject to vehicle type and availability.",
  },
];

const education = [
  {
    title: "Why Proper Tire Installation Matters",
    image: "Precision Wheel Service in the Driveway.png",
    description:
      "Correct mounting, balancing, inflation and wheel torque are important for vehicle safety, handling and tire performance.",
  },
  {
    title: "Can Every Tire Be Repaired?",
    image: "tire-repair.png",
    description:
      "Not every puncture is repairable. Damage to the sidewall, shoulder or internal structure may require tire replacement.",
  },
  {
    title: "Choosing the Right Replacement Battery",
    image: "Mechanic Measuring Car Batteries.png",
    description:
      "Battery dimensions, starting power, terminal placement and vehicle technology all matter when selecting a replacement.",
  },
];

function Photo({
  file,
  alt,
  className = "",
}: {
  file: string;
  alt: string;
  className?: string;
}) {
  return (
    <Image
      src={`/images/${encodeURIComponent(file)}`}
      alt={alt}
      width={1200}
      height={800}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      loading="lazy"
      className={`w-full object-cover ${className}`}
    />
  );
}

export default function ServicesPage() {
  return (
    <main
      id="installation"
      className="scroll-mt-36 bg-white text-[#082747]"
    >

      {/* HERO BANNER */}

      <section className="overflow-hidden bg-[#061A30] text-white">

        <div className="grid items-center lg:grid-cols-[44%_56%]">

          <div className="relative z-10 px-6 py-12 sm:px-10 lg:py-14 lg:pl-[max(2rem,calc((100vw-1280px)/2+1.5rem))] lg:pr-5">

            <div className="max-w-2xl">

              <p className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-red-400">
                Professional Mobile Installation
              </p>

              <h1 className="text-4xl font-black uppercase leading-tight sm:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
                Your Tires. Your Battery. Your Location.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-100">
                Skip the waiting room. Enjoy convenient mobile
                tire and battery installation at your home or
                workplace throughout select Metro Detroit
                communities.
              </p>

              <p className="mt-4 text-base text-gray-200">
                Purchased from GA5 or another retailer?
                We can help.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  href="/availability"
                  className={primaryButton}
                >
                  Check Your Area
                </Link>

                <Link
                  href="/request"
                  className={secondaryButton}
                >
                  Request Service
                </Link>

              </div>

            </div>

          </div>

          <div className="relative w-full">

            <Image
              src="/images/mobile-installation-hero.png.png"
              alt="GA5 mobile installation truck traveling on Michigan Avenue"
              width={1728}
              height={864}
              sizes="(min-width: 1024px) 56vw, 100vw"
              preload
              className="block h-auto w-full"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-[7%] bg-gradient-to-r from-[#061A30] to-transparent lg:block"
            />

          </div>

        </div>

      </section>

      {/* BENEFIT STRIP */}

      <section
        style={{ backgroundColor: red }}
        className="text-white"
      >

        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-7 text-center sm:grid-cols-3">

          <div>

            <h3 className="font-black uppercase">
              Convenient Installation
            </h3>

            <p className="mt-1 text-sm">
              At home or at work
            </p>

          </div>

          <div>

            <h3 className="font-black uppercase">
              Your Purchase. Your Choice.
            </h3>

            <p className="mt-1 text-sm">
              GA5 and third-party purchases
            </p>

          </div>

          <div>

            <h3 className="font-black uppercase">
              Flexible Service Coverage
            </h3>

            <p className="mt-1 text-sm">
              Select Metro Detroit areas and beyond
            </p>

          </div>

        </div>

      </section>

      {/* PURCHASE OPTIONS */}

      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">

        <div className="mx-auto mb-10 max-w-3xl text-center">

          <p className="text-sm font-black uppercase tracking-widest text-[#D71930]">
            Installation Made Convenient
          </p>

          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Wherever You Shop, We Can Help.
          </h2>

          <p className="mt-4 leading-relaxed text-gray-600">
            GA5 is your online destination for tires and
            automotive batteries. Mobile installation is an
            additional service designed to make your purchase
            more convenient.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2">

          <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <Photo
              file="tires-and-batteries.png"
              alt="Automotive tires and replacement batteries"
              className="h-64"
            />

            <div className="p-7">

              <h3 className="text-2xl font-black">
                Purchased From GA5?
              </h3>

              <p className="mt-3 leading-relaxed text-gray-600">
                Shop our selection of tires and automotive
                batteries, then request convenient installation
                at your location. Ask about available installation
                promotions when purchasing from GA5.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">

                <Link
                  href="/shop/tires"
                  className={primaryButton}
                >
                  Shop Tires
                </Link>

                <Link
                  href="/shop/batteries"
                  className={secondaryButton}
                >
                  Shop Batteries
                </Link>

              </div>

            </div>

          </article>

          <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <Photo
              file="Tire Delivery on the Front Porch.png"
              alt="Tires delivered to a residential address"
              className="h-64"
            />

            <div className="p-7">

              <h3 className="text-2xl font-black">
                Already Purchased Your Tires or Battery?
              </h3>

              <p className="mt-3 leading-relaxed text-gray-600">
                Purchased from another retailer? You can still
                request installation through GA5. Our team will
                confirm product compatibility, pricing and
                technician availability.
              </p>

              <Link
                href="/request"
                className={`${primaryButton} mt-6`}
              >
                Request Installation
              </Link>

            </div>

          </article>

        </div>

      </section>

      {/* SERVICE CARDS */}

      <section className="bg-slate-100 px-6 py-16 lg:py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-3xl text-center">

            <p className="text-sm font-black uppercase tracking-widest text-[#D71930]">
              Explore Our Services
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              More Than Just Installation
            </h2>

            <p className="mt-4 leading-relaxed text-gray-600">
              From routine tire maintenance to battery replacement,
              explore the mobile automotive services available
              through GA5 and participating service partners.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {services.map((service) => (

              <article
                key={service.title}
                className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="overflow-hidden">

                  <Photo
                    file={service.image}
                    alt={service.title}
                    className="h-48 transition duration-500 group-hover:scale-105"
                  />

                </div>

                <div className="flex flex-1 flex-col p-5">

                  <h3 className="text-xl font-black">
                    {service.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                    {service.description}
                  </p>

                  <Link
                    href={`/request?service=${service.id}#request-form`}
                    className="mt-5 font-bold text-[#D71930] hover:underline"
                  >
                    Request This Service →
                  </Link>

                </div>

              </article>

            ))}

          </div>

          <div className="mt-10 text-center">

            <Link
              href="/pricing"
              className={primaryButton}
            >
              Explore Service Pricing
            </Link>

          </div>

        </div>

      </section>

      {/* MOBILE INSTALLATION BENEFITS */}

      <section
        className="px-6 py-16 text-white lg:py-20"
        style={{ backgroundColor: navy }}
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">

            <p className="text-sm font-black uppercase tracking-widest text-red-400">
              Built Around Your Schedule
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Your Day Doesn't Have to Stop.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-200">
              Spend less time arranging transportation and
              waiting at a repair facility. Let the installation
              come to you.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-2">

            <article className="overflow-hidden rounded-xl bg-white text-[#082747]">

              <Photo
                file="Mobile Tire Service on a Sunny Suburban Street.png"
                alt="Mobile tire installation in a residential neighborhood"
                className="h-64"
              />

              <div className="p-7">

                <h3 className="text-2xl font-black">
                  Installation at Home
                </h3>

                <p className="mt-3 leading-relaxed text-gray-600">
                  Enjoy the convenience of tire or battery
                  installation without leaving home. A suitable,
                  level and safe work area is required.
                </p>

              </div>

            </article>

            <article className="overflow-hidden rounded-xl bg-white text-[#082747]">

              <Photo
                file="Professional Tire Service at Modern Offices.png"
                alt="Mobile tire installation at a workplace"
                className="h-64"
              />

              <div className="p-7">

                <h3 className="text-2xl font-black">
                  Installation at Work
                </h3>

                <p className="mt-3 leading-relaxed text-gray-600">
                  Request service while you work. Workplace
                  installations are subject to property permission,
                  safe access and technician availability.
                </p>

              </div>

            </article>

          </div>

        </div>

      </section>

      {/* EDUCATION */}

      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">

        <div className="mb-10 text-center">

          <p className="text-sm font-black uppercase tracking-widest text-[#D71930]">
            The GA5 Learning Center
          </p>

          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Know What Goes Into Your Installation
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Understanding your vehicle's needs helps you make
            informed decisions about installation and maintenance.
          </p>

        </div>

        <div className="grid gap-7 md:grid-cols-3">

          {education.map((item) => (

            <article
              key={item.title}
              className="overflow-hidden rounded-xl border border-gray-200 shadow-sm"
            >

              <Photo
                file={item.image}
                alt={item.title}
                className="h-56"
              />

              <div className="p-6">

                <h3 className="text-xl font-black">
                  {item.title}
                </h3>

                <p className="mt-3 leading-relaxed text-gray-600">
                  {item.description}
                </p>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* INTRODUCING THE BOX */}

      <section className="bg-slate-100 px-6 py-16 lg:py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">

            <Photo
              file="the-box-service-area.png"
              alt="Map of the GA5 primary Metro Detroit service area known as The Box"
              className="object-contain"
            />

          </div>

          <div>

            <p className="text-sm font-black uppercase tracking-widest text-[#D71930]">
              Locally Rooted. Conveniently Mobile.
            </p>

            <h2 className="mt-3 text-4xl font-black sm:text-5xl">
              Introducing The{" "}
              <span className="text-[#D71930]">
                Box.
              </span>
            </h2>

            <p className="mt-5 leading-relaxed text-gray-600">
              The Box is our primary mobile installation service
              area in Metro Detroit, Michigan. It helps customers
              identify locations eligible for standard service
              without an additional travel charge.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 rounded-lg bg-white p-5 text-sm font-semibold">

              <p>✓ North: I-96</p>
              <p>✓ South: I-94</p>
              <p>✓ West: I-275</p>
              <p>✓ East: M-39</p>

            </div>

            <h3 className="mt-7 text-2xl font-black">
              Outside The Box? Don't Count Us Out.
            </h3>

            <p className="mt-3 leading-relaxed text-gray-600">
              We may travel beyond our primary service area
              for an additional travel fee. Contact our team
              to discuss your location and available
              installation options.
            </p>

            <Link
              href="/availability"
              className={`${primaryButton} mt-7`}
            >
              Check Installation Availability
            </Link>

          </div>

        </div>

      </section>

      {/* EMPLOYMENT AND INSTALLER OPPORTUNITIES */}

      <section
        className="px-6 py-12 text-white lg:py-16"
        style={{ backgroundColor: navy }}
      >

        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

          <div>

            <p className="text-sm font-black uppercase tracking-widest text-red-400">
              Grow With GA5
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Building Our Installation Network
            </h2>

            <p className="mt-5 leading-relaxed text-gray-200">
              GA5 is working to expand its mobile installation
              operations and develop relationships with
              independent automotive service providers.
            </p>

            <p className="mt-4 leading-relaxed text-gray-200">
              We welcome interest from automotive technicians,
              individuals looking to develop their skills,
              independent mobile installers and established
              tire shops.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">

              <div className="rounded-lg border border-white/20 bg-white/10 p-4">

                <h3 className="font-bold text-white">
                  Employment Opportunities
                </h3>

                <p className="mt-2 text-sm text-gray-200">
                  Explore current and future opportunities
                  to work directly with GA5.
                </p>

              </div>

              <div className="rounded-lg border border-white/20 bg-white/10 p-4">

                <h3 className="font-bold text-white">
                  Independent Partnerships
                </h3>

                <p className="mt-2 text-sm text-gray-200">
                  Explore potential business partnerships
                  with your independent automotive business.
                </p>

              </div>

            </div>

            <div className="mt-7 flex flex-wrap gap-4">

              <Link
                href="/partners"
                className={primaryButton}
              >
                Explore Installer Opportunities
              </Link>

              <Link
                href="/availability"
                className={secondaryButton}
              >
                Check Service Coverage
              </Link>

            </div>

          </div>

          <Photo
            file="Thoughtful Tire Service Search at Home.png"
            alt="Customer researching automotive installation options"
            className="h-80 rounded-xl lg:h-96"
          />

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">

        <div className="mb-10 text-center">

          <p className="text-sm font-black uppercase tracking-widest text-[#D71930]">
            Getting Started Is Easy
          </p>

          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            How Mobile Installation Works
          </h2>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {[
            {
              number: "01",
              title: "Check Your Area",
              text: "Enter your ZIP code to explore service coverage and determine whether additional travel may be required.",
              href: "/availability",
              button: "Check Your Area",
            },
            {
              number: "02",
              title: "Explore Service Pricing",
              text: "Review our standard service rates and installation options before submitting your request.",
              href: "/pricing",
              button: "View Pricing",
            },
            {
              number: "03",
              title: "Request Your Service",
              text: "Tell us about your vehicle, location and service needs. Our team will contact you to confirm the details.",
              href: "/request",
              button: "Request Service",
            },
          ].map((step) => (

            <article
              key={step.number}
              className="flex flex-col rounded-xl border border-gray-200 bg-slate-50 p-7"
            >

              <span className="text-5xl font-black text-[#D71930]">
                {step.number}
              </span>

              <h3 className="mt-5 text-2xl font-black">
                {step.title}
              </h3>

              <p className="mt-3 flex-1 leading-relaxed text-gray-600">
                {step.text}
              </p>

              <Link
                href={step.href}
                className={`${primaryButton} mt-6`}
              >
                {step.button}
              </Link>

            </article>

          ))}

        </div>

      </section>

      {/* INSTALLATION QUESTIONS */}

      <section className="bg-slate-100 px-6 py-16">

        <div className="mx-auto max-w-4xl">

          <h2 className="mb-8 text-center text-3xl font-black">
            Before Your Installation
          </h2>

          {[
            {
              question:
                "Do I have to purchase my tires or battery from GA5?",
              answer:
                "No. We also accept installation requests for compatible products purchased from other retailers. Pricing and availability may differ.",
            },
            {
              question:
                "What kind of space is required?",
              answer:
                "A safe, level and accessible work area with adequate space around your vehicle. Property permission may be required.",
            },
            {
              question:
                "Do I need to be present during installation?",
              answer:
                "Vehicle access and authorization must be arranged before service. Contact our team to discuss your specific situation.",
            },
            {
              question:
                "Can I request installation outside The Box?",
              answer:
                "Yes. Extended travel may be available for an additional fee. We may also help identify participating installers or other installation resources.",
            },
            {
              question:
                "Does submitting a request confirm my appointment?",
              answer:
                "No. Our team must confirm service availability, pricing, vehicle compatibility and appointment details before your service is scheduled.",
            },
          ].map((item) => (

            <details
              key={item.question}
              className="mb-3 rounded-lg border border-gray-200 bg-white p-5"
            >

              <summary className="cursor-pointer font-bold">
                {item.question}
              </summary>

              <p className="mt-4 leading-relaxed text-gray-600">
                {item.answer}
              </p>

            </details>

          ))}

        </div>

      </section>

      {/* FINAL CALL TO ACTION */}

      <section
        className="px-6 py-16 text-white"
        style={{ backgroundColor: red }}
      >

        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">

          <Photo
            file="customer-service.png"
            alt="Customer service assistance with automotive installation"
            className="h-64 rounded-xl"
          />

          <div>

            <h2 className="text-3xl font-black sm:text-4xl">
              Let's Get You Moving.
            </h2>

            <p className="mt-4 leading-relaxed">
              Need help choosing a service, finding an
              installer or understanding your coverage?
              Contact GA5 and let our team help you explore
              your options.
            </p>

            <p className="mt-5 font-bold">
              Available 8 AM – 8 PM, seven days a week.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">

              <Link
                href="/request"
                className="inline-flex min-h-[50px] items-center justify-center rounded-md bg-white px-6 py-3 font-black text-[#D71930]"
              >
                Request Service
              </Link>

              <a
                href={site.phoneHref}
                className={secondaryButton}
              >
                Call {site.phone}
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
