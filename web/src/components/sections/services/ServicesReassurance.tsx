import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

const points = [
  {
    title: "We come to you",
    description:
      "Home, work, or roadside — our truck brings the tools so you do not have to tow in.",
  },
  {
    title: "Straight answers",
    description:
      "If a tire can be repaired, we say so. If a battery is fine for now, you will hear that too.",
  },
  {
    title: "Detroit rooted",
    description: `Serving ${site.locationLabel} with same-day help in most areas.`,
  },
];

export function ServicesReassurance() {
  return (
    <Section muted className="py-12 sm:py-14">
      <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        Service without the runaround
      </h2>
      <p className="mt-2 max-w-xl text-base text-muted">
        Fix what you need. Explain what can wait. Get you back on the road.
      </p>
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {points.map((point) => (
          <li key={point.title}>
            <h3 className="text-base font-semibold text-primary">{point.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {point.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
