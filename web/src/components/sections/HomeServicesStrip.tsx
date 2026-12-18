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
    <ul className="grid gap-3 p-3 lg:grid-cols-3">
      {tiles.map((tile) => (
        <li key={tile.href}>
          <Link
            href={tile.href}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-primary/10 bg-white lg:relative lg:min-h-72 lg:justify-end lg:border-0"
          >
            <span className="relative block aspect-[16/10] overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src={tile.image}
                alt={tile.imageAlt}
                fill
                className="object-cover object-[center_30%] transition-transform duration-300 group-hover:scale-[1.03] lg:object-[center_25%]"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </span>
            <span className="relative z-10 flex w-full flex-1 flex-col items-start gap-3 bg-white p-4 lg:flex-none lg:bg-primary lg:p-4">
              <span className="font-display text-lg font-extrabold uppercase leading-tight tracking-tight text-primary lg:text-white">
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
