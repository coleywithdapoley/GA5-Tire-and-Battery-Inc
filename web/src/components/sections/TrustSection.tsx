import Link from "next/link";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const trustPoints = [
  {
    title: "Local shop you can reach",
    description:
      "Talk to real people who know tires and batteries — not a call center queue.",
  },
  {
    title: "Clear recommendations",
    description:
      "We explain what your vehicle needs and what can wait, so you can decide with confidence.",
  },
  {
    title: "Built for daily drivers",
    description:
      "From sedans and SUVs to work trucks — practical service that keeps you moving.",
  },
];

export function TrustSection() {
  return (
    <Section muted id="trust">
      <SectionHeader
        title="Why drivers choose GA5"
        subtitle="Straightforward service from a team that treats your vehicle like our own."
        align="center"
        className="mx-auto"
      />
      <div className="grid gap-6 md:grid-cols-3">
        {trustPoints.map((point) => (
          <div
            key={point.title}
            className="rounded-xl border border-primary/10 bg-white p-6 text-center"
          >
            <div
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-white"
              aria-hidden
            >
              ★
            </div>
            <h3 className="mt-4 text-base font-semibold text-primary">
              {point.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {point.description}
            </p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-xl text-center text-sm text-muted">
        Questions before you visit?{" "}
        <Link href="/contact" className="font-semibold text-accent hover:underline">
          {site.ctas.contactUs}
        </Link>
        {" · "}
        <Link href="/services" className="font-semibold text-accent hover:underline">
          {site.ctas.viewServices}
        </Link>
      </p>
    </Section>
  );
}
