import Link from "next/link";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const points = [
  {
    title: "We explain before we upsell",
    description:
      "If a tire can be repaired, we say so. If a battery is fine for now, you will hear that too.",
  },
  {
    title: "Work done in-house",
    description:
      "Tire and battery service handled by our team — not handed off to a mystery third party.",
  },
  {
    title: "Straightforward scheduling",
    description:
      "Call, text, or request service online. We confirm what you need before you make the trip.",
  },
];

export function ServicesReassurance() {
  return (
    <Section muted>
      <SectionHeader
        title="Service without the runaround"
        subtitle="Our goal is simple: fix what you need, explain what can wait, and get you back on the road."
        align="center"
        className="mx-auto"
      />
      <ul className="grid gap-6 md:grid-cols-3">
        {points.map((point) => (
          <li
            key={point.title}
            className="rounded-xl border border-primary/10 bg-white p-6"
          >
            <h3 className="text-base font-semibold text-primary">{point.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {point.description}
            </p>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-8 max-w-xl text-center text-sm text-muted">
        <Link href="/request" className="font-semibold text-accent hover:underline">
          {site.ctas.requestService}
        </Link>
        {" · "}
        <Link href="/contact" className="font-semibold text-accent hover:underline">
          {site.ctas.contactUs}
        </Link>
      </p>
    </Section>
  );
}
