import Link from "next/link";
import { homeHowItWorks, site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function HomeHowItWorks() {
  return (
    <Section muted className="py-12 sm:py-14">
      <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        How it works
      </h2>
      <p className="mt-2 max-w-xl text-base text-muted">
        Four simple steps. No shop wait.
      </p>

      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {homeHowItWorks.map((item) => (
          <li key={item.step} className="relative">
            <span className="text-3xl font-bold text-accent">{item.step}</span>
            <h3 className="mt-2 text-base font-semibold text-primary">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-10 text-sm text-muted">
        Ready when you are.{" "}
        <Link href="/request" className="font-semibold text-accent hover:underline">
          {site.ctas.requestService} →
        </Link>
      </p>
    </Section>
  );
}
