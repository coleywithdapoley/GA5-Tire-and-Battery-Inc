import { whatHappensNext } from "@/content/request";
import { Section } from "@/components/ui/Section";

export function RequestWhatNext() {
  return (
    <Section muted className="py-12 sm:py-14">
      <h2 className="text-center text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        What happens next
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-center text-base text-muted">
        Simple steps — we come to you.
      </p>
      <ol className="mx-auto mt-8 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whatHappensNext.map((item) => (
          <li key={item.step}>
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
    </Section>
  );
}
