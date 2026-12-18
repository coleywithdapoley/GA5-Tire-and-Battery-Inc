import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";

const tiles = [
  {
    href: "/deals",
    eyebrow: "Tire deals and rebates",
    title: "View tire offers",
    image: "/images/service-tire-change-branded.jpg",
    imageAlt: "Tire offered by GA5",
  },
  {
    href: "/contact",
    eyebrow: "Mobile installation in select areas",
    title: "Check your area",
    image: "/images/ga5-truck-side-branded.jpg",
    imageAlt: "GA5 mobile service truck",
  },
  {
    href: "/shop/batteries",
    eyebrow: "Batteries",
    title: "Shop batteries",
    image: "/images/service-batteries-branded.jpg",
    imageAlt: "Car battery",
  },
] as const;

export function HomeServicesStrip() {
  return (
    <Section className="py-8 sm:py-12">
      <FadeIn>
        <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          Start here
        </h2>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
          Tire offers, installation where we cover you, and batteries by request.
        </p>
      </FadeIn>
      <ul className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-3">
        {tiles.map((tile, index) => (
          <li key={tile.href}>
            <FadeIn delay={Math.min(index * 0.06, 0.18)} y={12}>
              <Link
                href={tile.href}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm transition-colors hover:border-accent/40"
              >
                <div className="relative aspect-[2/1] overflow-hidden bg-surface-muted sm:aspect-[16/10]">
                  <Image
                    src={tile.image}
                    alt={tile.imageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <div className="px-4 py-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                    {tile.eyebrow}
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold uppercase tracking-tight text-primary">
                    {tile.title}
                  </p>
                </div>
              </Link>
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  );
}
