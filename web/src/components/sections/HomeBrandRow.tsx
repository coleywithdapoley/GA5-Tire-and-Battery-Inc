import Image from "next/image";
import Link from "next/link";
import { stockedBrands } from "@/content/brands";

export function HomeBrandRow() {
  return (
    <div className="flex flex-col gap-3 border-t border-primary/10 px-4 py-3 lg:flex-row lg:items-center">
      <p className="shrink-0 text-xs font-bold uppercase tracking-wide text-primary">Shop Top Tire Brands</p>
      <ul className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        {stockedBrands.map((brand) => (
          <li key={brand.name}>
            <Link
              href={`/shop/tires?brand=${brand.slug}`}
              aria-label={`Shop ${brand.name} tires`}
              className="flex h-11 items-center rounded-lg border border-primary/10 bg-white px-3"
            >
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={250}
                height={57}
                className="h-7 w-auto max-w-24 object-contain"
              />
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/shop/tires" className="shrink-0 self-start text-sm font-bold text-accent hover:underline lg:self-center">
        Explore All Tire Brands
      </Link>
    </div>
  );
}
