import Link from "next/link";
import { faqItems } from "@/content/faq";
import { homeHowItWorks, site } from "@/content/site";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";

const homeQuestionTitles = [
  "Where do you offer mobile service?",
  "How fast can you get to me?",
  "When do you charge my card?",
] as const;

const homeQuestions = homeQuestionTitles.flatMap((title) => {
  const match = faqItems.find((item) => item.question === title);
  return match ? [match] : [];
});

export function HomeHowItWorks() {
  return (
    <Section className="py-10 sm:py-14">
      <FadeIn>
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          How online ordering works
        </h2>
        <p className="mt-1.5 max-w-xl text-sm text-muted sm:text-base">
          Find a product, then choose delivery or installation where GA5 covers you.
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

      <FadeIn delay={0.1}>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-primary sm:mt-8 sm:text-base">
          Battery installation is free in The Box when you buy the battery from
          GA5. Tire installation is $18 to $25 per tire. Manufacturer rebates
          are listed as separate offers on Deals. The Box includes{" "}
          {site.serviceAreaCitiesPlain}.
        </p>
      </FadeIn>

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
          <Link href="/faq" className="text-sm font-bold text-accent hover:underline">
            View all FAQs
          </Link>
        </p>
      </FadeIn>
    </Section>
  );
}
