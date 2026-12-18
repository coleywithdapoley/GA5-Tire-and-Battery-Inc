import Link from "next/link";
import { homeHowItWorks, site } from "@/content/site";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";

const homeQuestions = [
  {
    question: "Where do you deliver?",
    answer:
      "Tires can ship to an eligible address. Mobile installation is in The Box around Inkster: " +
      site.serviceAreaCitiesPlain +
      ". Outside The Box, a travel fee may apply.",
  },
  {
    question: "How do I check installation availability?",
    answer:
      "Call or text " +
      site.phone +
      ", or send a note on the contact page with your address. We confirm the stop is in The Box before we schedule. Tire installation is $18 to $25 per tire. Battery installation is free in The Box when you buy the battery from GA5.",
  },
  {
    question: "How do I track my order?",
    answer:
      "There is no tracking page on this site. After you order, we contact you to confirm. Your card is not charged until the product ships. Call or text " +
      site.phone +
      " if you need an update.",
  },
] as const;

export function HomeHowItWorks() {
  return (
    <Section className="py-10 sm:py-14">
      <FadeIn>
        <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          How online ordering works
        </h2>
        <p className="mt-1.5 max-w-xl text-sm text-muted sm:text-base">
          Find your products online. Choose the delivery or local installation option available for your location.
        </p>
      </FadeIn>

      <ol className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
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

      <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2">
        <FadeIn delay={0.08}>
          <div className="h-full rounded-xl border border-primary/10 bg-white p-4 shadow-sm">
            <h3 className="font-display text-base font-extrabold uppercase tracking-wide text-primary">
              Nationwide tire delivery
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Ship to an eligible address. The card is not charged until the product ships.
            </p>
            <Link href="/shop/tires" className="mt-3 inline-block text-sm font-bold text-accent hover:underline">
              Shop tires
            </Link>
          </div>
        </FadeIn>
        <FadeIn delay={0.12}>
          <div className="h-full rounded-xl border border-primary/10 bg-white p-4 shadow-sm">
            <h3 className="font-display text-base font-extrabold uppercase tracking-wide text-primary">
              Local installation in The Box
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Check your area and review installation options. Tire installation is $18 to $25 per tire.
            </p>
            <Link href="/contact" className="mt-3 inline-block text-sm font-bold text-accent hover:underline">
              Check your area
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
              <p className="pb-4 text-sm leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-4">
          <Link
            href="/faq"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-primary px-5 text-sm font-bold text-white hover:bg-primary/90 sm:w-auto"
          >
            View all FAQs
          </Link>
        </p>
      </FadeIn>
    </Section>
  );
}
