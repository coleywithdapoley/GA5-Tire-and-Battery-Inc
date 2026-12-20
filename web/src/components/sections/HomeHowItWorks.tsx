import Link from "next/link";
import { homeHowItWorks, site } from "@/content/site";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";

const homeQuestions = [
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
    <Section className="py-10 sm:py-14">
      <FadeIn>
        <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          How It Works
        </h2>
        <p className="mt-1.5 max-w-xl text-sm text-muted sm:text-base">
         Shop online in four easy steps. Choose nationwide tire delivery or convenient mobile installation where available.
        </p>
      </FadeIn>

      <ol className="mt-6 grid gap-4 lg:mt-8 lg:grid-cols-4 lg:gap-5">
        {homeHowItWorks.map((item, index) => (
          <li key={item.step}>
            <FadeIn delay={Math.min(index * 0.06, 0.24)} y={14}>
              <div className="h-full rounded-xl border border-primary/10 bg-white/80 p-4 shadow-sm sm:p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-lg font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-base font-bold uppercase tracking-wide text-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>

      <div className="mt-5 grid gap-3 lg:mt-6 lg:grid-cols-2">
        <FadeIn delay={0.08}>
          <div className="h-full rounded-xl border border-primary/10 bg-white p-4 shadow-sm">
            <h3 className="font-display text-base font-extrabold uppercase tracking-wide text-primary">
              Nationwide Tire Delivery
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
             Shop tires online and enjoy convenient nationwide delivery straight to your door. 
            </p>
            <Link href="/shop/tires" className="mt-3 inline-block text-sm font-bold text-accent hover:underline">
              Shop Tires
            </Link>
          </div>
        </FadeIn>
        <FadeIn delay={0.12}>
          <div className="h-full rounded-xl border border-primary/10 bg-white p-4 shadow-sm">
            <h3 className="font-display text-base font-extrabold uppercase tracking-wide text-primary">
              Mobile Tire & Battery Installation
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Enjoy convenient mobile tire and battery installation at your home or workplace in select areas throughout Metro Detroit.
            </p>
            <Link href="/availability" className="mt-3 inline-block text-sm font-bold text-accent hover:underline">
              Check Installation Availability
            </Link>
          </div>
        </FadeIn>
      </div>

      <FadeIn delay={0.12}>
        <div className="mt-8 divide-y divide-primary/10 overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm">
          {homeQuestions.map((item) => (
            <details key={item.question} className="group px-4 py-1 sm:px-6">
              <summary className="cursor-pointer list-none py-3 text-sm font-bold text-primary marker:content-none sm:py-4 sm:text-base [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.question}
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-accent transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-muted">
                {item.answer}
                {"href" in item && item.href ? (
                  <>
                    {" "}
                    <Link href={item.href} className="font-bold text-accent hover:underline">
                      {item.linkLabel}
                    </Link>
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-4">
          <Link
            href="/faq"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-primary px-5 text-sm font-bold text-white hover:bg-primary/90 sm:w-auto"
          >
            View All FAQs
          </Link>
        </p>
      </FadeIn>
    </Section>
  );
}
