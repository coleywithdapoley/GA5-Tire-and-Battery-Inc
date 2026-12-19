import Link from "next/link";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const trustPoints = [
  {
    title: "Nationwide Tire Delivery",
    description:
    "Shop tires online and have them delivered straight to your door, wherever you are in the United States.", 
  },
  {
    title: "Knowledgeable Customer Support",
    description:
      "Get assistance choosing the right tires and automotive batteries for your vehicle.",
  },
  {
    title: "Convenient Mobile Installation",
    description:
      "Skip the tire shop with mobile tire and battery installation available in select areas throughout Metro Detroit.",
  },
];

export function TrustSection() {
  return (
    <Section muted id="trust">
      <SectionHeader
       title="Why Shop With GA5?"
        subtitle="Quality products, convenient online shopping, nationwide tire delivery, and local installation options."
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
        Need help with your purchase or installation?{" "}
        <Link href="/contact" className="font-semibold text-accent hover:underline">
          {site.ctas.contactUs}
        </Link>
        {" · "}
        <Link href="/services" className="font-semibold text-accent hover:underline">
          View Installation Services
        </Link>
      </p>
    </Section>
  );
}
