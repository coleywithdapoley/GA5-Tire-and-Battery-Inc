import Image from "next/image";
import Link from "next/link";
import { stockedBrands } from "@/content/brands";
export function HomeBrandRow() {
  return (
    <section className="bg-white pb-6 pt-2 sm:pb-8">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
          Tire brands
        </p>
        <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          Shop by brand
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          These brands are in the tire search. Open the search and use the brand
          filter. More brands are listed there.
        </p>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {stockedBrands.map((brand) => (
            <li key={brand.name}>
              <Link
                href="/shop/tires"
                className="flex h-20 items-center justify-center rounded-xl border border-primary/10 bg-white px-4 shadow-sm transition-colors hover:border-accent/40"
              >
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  width={250}
                  height={57}
                  className="h-9 w-auto max-w-full object-contain"
                />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link href="/shop/tires" className="text-sm font-bold text-accent hover:underline">
            More brands
          </Link>
        </p>
        </div>
      </div>
    </section>
  );
}
