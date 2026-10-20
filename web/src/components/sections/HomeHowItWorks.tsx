import Link from "next/link";
import { homeHowItWorks, site } from "@/content/site";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function HomeHowItWorks() {
  return (
    <Section muted className="py-10 sm:py-14">
      <FadeIn>
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          How it works
        </h2>
        <p className="mt-1.5 max-w-xl text-sm text-muted sm:text-base">
          Four simple steps. No shop wait.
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

      <FadeIn delay={0.12}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="/request">{site.ctas.requestService}</Button>
          <Button href={site.phoneHref} variant="secondary">
            Call {site.phone}
          </Button>
          <Link
            href="/pricing"
            className="text-sm font-bold text-accent hover:underline sm:ml-2"
          >
            See pricing first →
          </Link>
        </div>
      </FadeIn>
    </Section>
  );
}
