import Link from "next/link";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

const appointmentSteps = [
  {
    number: "01",
    title: "Submit Your Request",
    description:
      "Tell us about your vehicle, the service you need, your location and your preferred appointment.",
  },
  {
    number: "02",
    title: "Review Your Details",
    description:
      "Our team reviews your request, checks service availability and confirms your estimated pricing.",
  },
  {
    number: "03",
    title: "Confirm Your Appointment",
    description:
      "We contact you by phone, text or email to coordinate your appointment and discuss any additional requirements.",
  },
  {
    number: "04",
    title: "Prepare for Service",
    description:
      "Have your vehicle and any required products ready at the agreed location when your technician arrives.",
  },
];

const preparationItems = [
  {
    title: "Vehicle Accessibility",
    description:
      "Park your vehicle in a safe, accessible location with sufficient space for our technician and equipment.",
  },
  {
    title: "Vehicle Keys",
    description:
      "Make arrangements to provide access to your vehicle when required for the scheduled service.",
  },
  {
    title: "Tires & Batteries",
    description:
      "If you purchased products elsewhere, have them available at your service location.",
  },
  {
    title: "Parking Permission",
    description:
      "If service is requested at an apartment, workplace or private property, confirm that vehicle maintenance is permitted.",
  },
  {
    title: "Appointment Instructions",
    description:
      "Let our team know about gate codes, parking restrictions or other access requirements before your appointment.",
  },
  {
    title: "Stay Reachable",
    description:
      "Keep your phone available in case our team needs to confirm information or contact you regarding your appointment.",
  },
];

const bookingFaqs = [
  {
    question: "Is my appointment confirmed when I submit a request?",
    answer:
      "No. Submitting a request allows our team to review your service needs and availability. Your appointment is confirmed after GA5 contacts you.",
  },
  {
    question: "Can I request same-day service?",
    answer:
      "Yes. Same-day service requests are welcome and depend on technician availability, your location and the service requested.",
  },
  {
    question: "Do I have to pay before submitting a request?",
    answer:
      "No payment is required to submit a service request. If a deposit or advance payment is necessary, GA5 will explain the requirements during the confirmation process.",
  },
  {
    question: "Can I request service at my workplace?",
    answer:
      "Yes. Workplace appointments may be available when the location is within our service coverage and provides a safe, accessible area for the requested service.",
  },
  {
    question: "Can I have more than one service performed?",
    answer:
      "Yes. Include your additional service needs in the request details so our team can review them together. The standard mobile service fee applies once per visit.",
  },
  {
    question: "Can I supply my own tires or battery?",
    answer:
      "Yes. GA5 can install compatible products purchased elsewhere, subject to vehicle compatibility and service requirements. Free standard battery installation requires a qualifying GA5 battery purchase. The $25 mobile service fee still applies.",
  },
  {
    question: "What if I need to reschedule my appointment?",
    answer:
      "Contact GA5 as soon as possible so our team can review available scheduling options.",
  },
  {
    question: "What happens if my ZIP code is outside the standard service area?",
    answer:
      "You may still request an availability review. Additional travel charges may apply, and service availability must be confirmed by our team.",
  },
];

export function RequestWhatNext() {
  return (
    <>
      {/* APPOINTMENT PROCESS */}

      <Section className="bg-[#E3EAF2] bg-[linear-gradient(135deg,#F8FAFC_0%,#DCE6F0_100%)] border-y border-[#CBD5E1] py-6 sm:py-9">

        <div className="mx-auto max-w-3xl text-center">

          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-primary sm:text-4xl">
            From Request to Appointment
          </h2>

          <div className="mx-auto mt-3 h-1.5 w-20 rounded-full bg-accent" />

          <p className="mt-3 text-base leading-relaxed text-muted">
            Here is what you can expect after requesting
            service with GA5 Tire & Battery.
          </p>

        </div>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {appointmentSteps.map((item) => (
            <li
              key={item.number}
              className="group h-full rounded-2xl border border-primary/10 border-t-4 border-t-accent bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
            >

              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent font-display text-2xl font-extrabold text-white">
                {item.number}
              </span>

              <h3 className="mt-3 font-display text-xl font-extrabold text-primary">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.description}
              </p>

            </li>
          ))}

        </ol>

        {/* APPOINTMENT CONFIRMATION NOTICE */}

        <div className="mt-5 rounded-xl border border-accent/20 bg-accent/5 p-5 sm:p-7">

          <p className="text-lg font-extrabold text-accent">
            Important: Appointment Confirmation
          </p>

          <p className="mt-2 text-sm leading-relaxed text-primary sm:text-base">
            Your service request is not a confirmed appointment.
            Our team will contact you to coordinate scheduling,
            review service availability and confirm pricing.
          </p>

        </div>

      </Section>

      {/* APPOINTMENT PREPARATION */}

      <Section className="bg-[#F1F5F9] bg-[repeating-linear-gradient(135deg,transparent_0px,transparent_24px,rgba(15,35,60,0.035)_24px,rgba(15,35,60,0.035)_26px)] py-6 sm:py-9">

        <div className="grid items-stretch gap-5 lg:grid-cols-[1fr_2fr] lg:gap-6">

          {/* RED INFORMATION PANEL */}

          <div className="flex flex-col rounded-2xl bg-accent p-6 text-white shadow-md sm:p-7">

            <h2 className="font-display text-3xl font-extrabold uppercase leading-tight sm:text-4xl">
              Preparing for Your Appointment
            </h2>

            <div className="mt-5 h-1 w-16 rounded-full bg-white" />

            <p className="mt-3 text-base leading-relaxed text-white/95">
              A little preparation can help your technician
              complete your service more efficiently.
            </p>

            <div className="mt-5 border-t border-white/30 pt-6">

              <p className="text-lg font-bold">
                Questions about your appointment?
              </p>

              <a
                href={site.phoneHref}
                className="mt-5 flex min-h-12 w-full items-center justify-center rounded-lg bg-white px-5 py-3 text-center text-sm font-extrabold text-accent transition-colors hover:bg-white/90"
              >
                Call {site.phone}
              </a>

              <p className="mt-5 text-center text-sm leading-relaxed text-white/90">
                8 AM – 8 PM
                <br />
                Seven Days a Week
              </p>

            </div>

          </div>

          {/* PREPARATION CHECKLIST */}

          <div className="grid gap-4 sm:grid-cols-2">

            {preparationItems.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-primary/10 border-l-4 border-l-accent bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
              >

                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-xl font-extrabold text-accent"
                >
                  ✓
                </span>

                <h3 className="mt-4 text-lg font-extrabold text-primary">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

              </article>
            ))}

          </div>

        </div>

      </Section>

      {/* BOOKING FAQ */}

      <Section className="bg-[#DCE6F0] bg-[radial-gradient(ellipse_at_top_right,#FFFFFF_0%,#DCE6F0_65%)] border-t border-[#CBD5E1] py-6 sm:py-9">

        <div className="mx-auto max-w-4xl">

          <div className="text-center">

            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-primary sm:text-4xl">
              Booking Questions
            </h2>

            <div className="mx-auto mt-3 h-1.5 w-20 rounded-full bg-accent" />

            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted">
              Find answers to common questions about requesting,
              scheduling and preparing for mobile service.
            </p>

          </div>

          <div className="mt-6 space-y-3">

            {bookingFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm open:border-accent/40"
              >

                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-accent/5 sm:px-7 [&::-webkit-details-marker]:hidden">

                  <h3 className="text-sm font-bold leading-relaxed text-primary group-open:text-accent sm:text-base">
                    {faq.question}
                  </h3>

                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-xl font-bold text-white transition-transform group-open:rotate-45"
                  >
                    +
                  </span>

                </summary>

                <div className="border-t border-accent/15 px-5 py-5 sm:px-7">

                  <p className="text-sm leading-relaxed text-muted sm:text-base">
                    {faq.answer}
                  </p>

                </div>

              </details>
            ))}

          </div>

          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">

            <Link
              href="/faq"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-accent bg-white px-7 py-3 text-sm font-bold text-accent transition-colors hover:bg-accent/5"
            >
              View All FAQs
            </Link>

            <Link
              href="/pricing"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-7 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              View Service Pricing
            </Link>

          </div>

        </div>

      </Section>
    </>
  );
}
