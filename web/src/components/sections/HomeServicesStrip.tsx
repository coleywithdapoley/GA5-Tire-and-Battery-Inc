import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    href: "/deals",
    title: "Tire Deals & Rebates",
    cta: "View Current Offers",
    image: "/images/tire-deals-rebates.jpg",
    imageAlt: "Four tires lined up for current tire deals and rebates",
  },
  {
    href: "/availability",
    title: "Mobile Installation in Select Areas",
    cta: "Check Your Area",
    image: "/images/mobile-installation-truck.jpg",
    imageAlt: "GA5 Tire and Battery mobile service truck",
  },
  {
    href: "/shop/batteries",
    title: "Automotive Batteries",
    cta: "Shop Batteries",
    image: "/images/shop-batteries.jpg",
    imageAlt: "ACDelco, Interstate Batteries, and DieHard car batteries",
  },
] as const;

export function HomeServicesStrip() {
  return (
    <ul className="grid gap-3 p-3 lg:grid-cols-3">
      {tiles.map((tile) => (
        <li key={tile.href}>
          <Link
            href={tile.href}
            className="flex h-full flex-col items-start gap-3 overflow-hidden rounded-xl border border-primary/10 bg-white p-4"
          >
            {"image" in tile ? (
              <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-lg">
                <Image
                  src={tile.image}
                  alt={tile.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </span>
            ) : null}
            <span className="font-display text-lg font-extrabold uppercase leading-tight tracking-tight text-primary">
              {tile.title}
            </span>
            <span className="mt-auto inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-sm font-bold text-white">
              {tile.cta}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
