import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    href: "/deals",
    title: "Tire deals and rebates",
    cta: "View tire offers",
    image: "/images/service-tire-change-branded.jpg",
    imageAlt: "Tire offered by GA5",
  },
  {
    href: "/contact",
    title: "Mobile installation in select areas",
    cta: "Check your area",
    image: "/images/ga5-hero-truck-branded.jpg",
    imageAlt: "GA5 mobile service truck",
  },
  {
    href: "/shop/batteries",
    title: "Interstate Batteries",
    cta: "Shop batteries",
    image: "/images/service-batteries-branded.jpg",
    imageAlt: "Car battery",
  },
] as const;

export function HomeServicesStrip() {
  return (
    <ul className="grid gap-3 p-3 sm:grid-cols-3">
      {tiles.map((tile) => (
        <li key={tile.href}>
          <Link
            href={tile.href}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-primary/10 bg-white"
          >
            <span className="relative block aspect-[16/10] overflow-hidden">
              <Image
                src={tile.image}
                alt={tile.imageAlt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </span>
            <span className="flex flex-1 flex-col items-start gap-3 p-4">
              <span className="font-display text-lg font-extrabold uppercase leading-tight tracking-tight text-primary">
                {tile.title}
              </span>
              <span className="mt-auto inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-sm font-bold text-white">
                {tile.cta}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
