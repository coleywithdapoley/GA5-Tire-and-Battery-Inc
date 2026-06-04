import { whatHappensNext } from "@/content/request";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function RequestWhatNext() {
  return (
    <Section muted>
      <SectionHeader
        title="What happens next"
        subtitle="A simple process — no automated scheduling surprises."
        align="center"
        className="mx-auto"
      />
      <ol className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
        {whatHappensNext.map((item) => (
          <li
            key={item.step}
            className="rounded-xl border border-primary/10 bg-white p-6"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white"
              aria-hidden
            >
              {item.step}
            </span>
            <h3 className="mt-4 text-base font-semibold text-primary">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
