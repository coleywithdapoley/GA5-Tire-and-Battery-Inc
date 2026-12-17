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
          GA5. Tire installation is $18 to $25 per tire. A set of 4 tires priced
          from $450 to $749 is $50 off, and a set of 4 priced at $750 or more is
          $100 off. The Box includes {site.serviceAreaCitiesPlain}.
        </p>
      </FadeIn>

      <FadeIn delay={0.12}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button href="/shop/tires">{site.ctas.shopTires}</Button>
          <Button href="/shop/batteries" variant="secondary">
            {site.ctas.shopBatteries}
          </Button>
          <Button href="/deals" variant="secondary">
            View tire offers
          </Button>
          <Link
            href="/faq"
            className="text-sm font-bold text-accent hover:underline sm:ml-2"
          >
            Common questions →
          </Link>
        </div>
      </FadeIn>
    </Section>
  );
}
