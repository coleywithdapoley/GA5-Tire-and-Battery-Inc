import Link from "next/link";

const tiles = [
  {
    href: "/deals",
    title: "Tire deals and rebates",
    cta: "View tire offers",
  },
  {
    href: "/contact",
    title: "Mobile installation in select areas",
    cta: "Check your area",
  },
  {
    href: "/shop/batteries",
    title: "Interstate Batteries",
    cta: "Shop batteries",
  },
] as const;

export function HomeServicesStrip() {
  return (
    <ul className="grid gap-3 p-3 lg:grid-cols-3">
      {tiles.map((tile) => (
        <li key={tile.href}>
          <Link
            href={tile.href}
            className="flex h-full flex-col items-start gap-3 rounded-xl border border-primary/10 bg-white p-4"
          >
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
