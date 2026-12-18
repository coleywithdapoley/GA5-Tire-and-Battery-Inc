import Image from "next/image";
import Link from "next/link";
import { stockedBrands } from "@/content/brands";

export function HomeBrandRow() {
  return (
    <div className="border-t border-primary/10 px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-wide text-primary">Shop top tire brands</p>
        <Link href="/shop/tires" className="shrink-0 text-sm font-bold text-accent hover:underline">
          More brands
        </Link>
      </div>
      <ul className="mt-3 flex flex-wrap items-center gap-2">
        {stockedBrands.map((brand) => (
          <li key={brand.name}>
            <Link
              href="/shop/tires"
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
    </div>
  );
}
