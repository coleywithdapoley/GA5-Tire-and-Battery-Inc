import { whatHappensNext } from "@/content/request";
import { Section } from "@/components/ui/Section";

export function RequestWhatNext() {
  return (
    <Section muted className="py-10 sm:py-12">
      <h2 className="text-center font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
        What happens next
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-center text-sm text-muted sm:text-base">
        After you submit — or if you call instead.
      </p>
      <ol className="mx-auto mt-6 grid max-w-4xl gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {whatHappensNext.map((item) => (
          <li
            key={item.step}
            className="rounded-xl border border-primary/10 bg-white/80 p-4 shadow-sm"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent font-display text-base font-extrabold text-white">
              {item.step}
            </span>
            <h3 className="mt-3 font-display text-sm font-bold uppercase tracking-wide text-primary">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
