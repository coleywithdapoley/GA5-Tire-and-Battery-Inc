import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";

export function HomeBrandStrip() {
  return (
    <Section className="py-6 sm:py-10">
      <FadeIn>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-primary/10 shadow-sm sm:aspect-[16/10]">
            <Image
              src="/images/ga5-truck-side-branded.jpg"
              alt="GA5 Tire and Battery mobile service truck"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-primary/10 shadow-sm sm:aspect-[16/10]">
            <Image
              src="/images/ga5-roadside-action-branded.jpg"
              alt="GA5 roadside tire service in The Box around Inkster"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-muted sm:text-sm">
          Fully equipped mobile truck — we come to you in The Box around
          Inkster.
        </p>
      </FadeIn>
    </Section>
  );
}
