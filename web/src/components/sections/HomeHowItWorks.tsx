
import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";

const steps = [
  {
    step: 1,
    title: "Find Your Tires",
    description: "Search by vehicle or tire size.",
    image: "/images/Tire Store Laptop with Magnifying Glass.png",
  },
  {
    step: 2,
    title: "Choose Your Tires",
    description: "Compare brands, prices and available offers.",
    image: "/images/Glossy Trio of Performance Tires.png",
  },
  {
    step: 3,
    title: "Choose Delivery",
    description: "Choose free eligible tire shipping or available mobile installation.",
    image: "/images/Nationwide Tire Delivery at Your Door.png",
  },
  {
    step: 4,
    title: "Place Your Order",
    description: "Submit your order and receive confirmation.",
    image: "/images/Order Confirmation Success Screen.png",
  },
];

const homeQuestions = [
  {
    question: "Do You Offer Free Shipping?",
    answer:
      "Yes! We offer free nationwide shipping on eligible tire orders. Shipping eligibility is subject to your delivery location and order details.",
  },
  {
    question: "Where Do You Deliver?",
    answer:
      "We offer nationwide tire delivery straight to your door. Mobile tire and battery installation is available in select areas throughout Metro Detroit, Michigan.",
  },
  {
    question: "How Do I Check Installation Availability?",
    answer:
      "Enter your ZIP code on our website to check mobile installation availability in your area.",
    href: "/availability",
    linkLabel: "Check Installation Availability",
  },
  {
    question: "How Do I Track My Order?",
    answer:
      "For order status and shipping updates, call " +
      site.phone +
      ".",
  },
] as const;

export function HomeHowItWorks() {
  return (
    <Section className="py-12 sm:py-16">

      <FadeIn>
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">

            <span className="hidden h-[2px] w-16 bg-accent sm:block" />

            <h2 className="font-display text-3xl font-extrabold uppercase italic tracking-tight text-primary sm:text-4xl lg:text-5xl">
              How It <span className="text-accent">Works</span>
            </h2>

            <span className="hidden h-[2px] w-16 bg-accent sm:block" />

          </div>

          <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-muted lg:text-lg">
            Shop online in four easy steps. Find your tires,
            choose your delivery option, and leave the rest to us.
          </p>
        </div>
      </FadeIn>

      <ol className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">

        {steps.map((item) => (
          <li key={item.step} className="h-full">

            <div className="relative flex h-full flex-col items-center overflow-hidden rounded-xl border border-primary/10 bg-white p-3 text-center shadow-sm transition-shadow hover:shadow-lg sm:p-5">

              <span className="absolute left-0 top-0 z-10 flex h-9 w-11 items-center justify-center rounded-br-xl bg-accent font-display text-xl font-extrabold italic text-white">
                {item.step}
              </span>

              <div className="relative mt-5 h-[110px] w-full sm:h-[150px] lg:h-[170px]">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 45vw, 25vw"
                  className="object-contain"
                  unoptimized
                />

              </div>

              <h3 className="mt-4 font-display text-base font-extrabold uppercase tracking-tight text-primary lg:text-xl">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>

            </div>

          </li>
        ))}

      </ol>

      <FadeIn>
        <div className="mt-8 rounded-xl bg-primary px-5 py-7 text-center text-white sm:px-8">

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-10 w-10 shrink-0"
              aria-hidden="true"
            >
              <path d="M1 3h15v13H1z" />
              <path d="M16 8h4l3 3v5h-7z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>

            <h3 className="font-display text-2xl font-extrabold uppercase italic sm:text-3xl lg:text-4xl">
              FREE Nationwide Tire Shipping
            </h3>

          </div>

          <p className="mt-2 text-sm text-white/90 sm:text-base">
            Shop online and get eligible tire orders delivered
            straight to your door at no shipping cost.
          </p>

          <Link
            href="/shop/tires"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-lg bg-accent px-8 py-3 font-bold text-white hover:bg-accent/90"
          >
            Shop Tires Now
          </Link>

        </div>
      </FadeIn>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">

        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-md">

          <div className="relative h-[220px] w-full sm:h-[280px]">

            <Image
              src="/images/Nationwide Tire Delivery at Your Door.png"
              alt="Nationwide tire delivery"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
              unoptimized
            />

            <span className="absolute left-4 top-4 rounded-md bg-accent px-4 py-2 text-sm font-extrabold uppercase text-white">
              Free Shipping
            </span>

          </div>

          <div className="flex flex-1 flex-col p-6">

            <h3 className="font-display text-xl font-extrabold uppercase text-primary lg:text-2xl">
              Free Nationwide Tire Delivery
            </h3>

            <p className="mt-3 flex-1 text-base leading-relaxed text-muted">
              Shop leading tire brands online and enjoy
              convenient free shipping on eligible orders
              delivered straight to your door.
            </p>

            <Link
              href="/shop/tires"
              className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-accent px-6 py-3 text-base font-bold text-white hover:bg-accent/90 sm:w-fit"
            >
              Shop Tires
            </Link>

          </div>
        </div>

        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-md">

          <div className="relative h-[220px] w-full sm:h-[280px]">

            <Image
              src="/images/Mobile Tire Service in Action.png"
              alt="GA5 mobile tire installation technician"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
              unoptimized
            />

            <span className="absolute left-4 top-4 rounded-md bg-primary px-4 py-2 text-sm font-extrabold uppercase text-white">
              We Come To You
            </span>

          </div>

          <div className="flex flex-1 flex-col p-6">

            <h3 className="font-display text-xl font-extrabold uppercase text-primary lg:text-2xl">
              Mobile Tire &amp; Battery Installation
            </h3>

            <p className="mt-3 flex-1 text-base leading-relaxed text-muted">
              Enjoy convenient mobile tire and battery
              installation at your home or workplace in
              select areas throughout Metro Detroit.
            </p>

            <Link
              href="/availability"
              className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-6 py-3 text-center text-base font-bold text-white hover:bg-primary/90 sm:w-fit"
            >
              Check Installation Availability
            </Link>

          </div>
        </div>

      </div>

      <FadeIn delay={0.12}>

        <div className="mt-12 text-center">

          <h2 className="font-display text-2xl font-extrabold uppercase text-primary sm:text-3xl">
            Frequently Asked{" "}
            <span className="text-accent">Questions</span>
          </h2>

        </div>

        <div className="mt-6 divide-y divide-primary/10 overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm">

          {homeQuestions.map((item) => (
            <details
              key={item.question}
              className="group px-5 py-2 sm:px-6"
            >

              <summary className="cursor-pointer list-none py-3 text-base font-bold text-primary marker:content-none sm:py-4 [&::-webkit-details-marker]:hidden">

                <span className="flex items-start justify-between gap-4">

                  {item.question}

                  <span
                    aria-hidden
                    className="shrink-0 text-xl text-accent transition-transform group-open:rotate-45"
                  >
                    +
                  </span>

                </span>

              </summary>

              <p className="pb-4 text-base leading-relaxed text-muted">

                {item.answer}

                {"href" in item && item.href ? (
                  <>
                    {" "}
                    <Link
                      href={item.href}
                      className="font-bold text-accent hover:underline"
                    >
                      {item.linkLabel}
                    </Link>
                  </>
                ) : null}

              </p>

            </details>
          ))}

        </div>

        <div className="mt-6 text-center">

          <Link
            href="/faq"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-bold text-white hover:bg-primary/90 sm:w-auto"
          >
            View All FAQs
          </Link>

        </div>

      </FadeIn>

    </Section>
  );
}
