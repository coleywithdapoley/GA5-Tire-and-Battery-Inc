import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";
import { TireCartButton } from "@/components/layout/TireCartButton";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary/15 bg-white/95 shadow-sm backdrop-blur">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:gap-4 sm:px-6 sm:py-2.5 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5">
          <Image
            src="/images/ga5-logo-official.png"
            alt={`${site.name} logo`}
            width={160}
            height={64}
            className="h-9 w-auto rounded-md bg-black object-contain sm:h-11"
            priority
          />
          <span className="hidden min-w-0 flex-col sm:flex">
            <span className="font-display text-sm font-extrabold uppercase leading-tight tracking-wide text-primary">
              Tires &amp; batteries
            </span>
            <span className="truncate text-[11px] font-medium text-muted">
              Shop online
            </span>
          </span>
        </Link>

        <NavLinks className="hidden items-center gap-3 text-[13px] xl:flex" />

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.phoneHref}
            className="hidden text-sm font-bold text-primary hover:text-accent xl:inline"
          >
            {site.phone}
          </a>
          <TireCartButton className="min-h-10 px-3" />
          <Button
            href="/shop/tires"
            className="hidden min-h-10 px-4 text-xs uppercase tracking-wide xl:inline-flex"
          >
            {site.ctas.shopTires}
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
