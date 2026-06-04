import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "@/components/layout/MobileNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white"
            aria-hidden
          >
            GA5
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-bold leading-tight text-primary sm:text-base">
              {site.name}
            </span>
            <span className="hidden text-xs text-muted sm:block">
              Tire &amp; Battery
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main"
        >
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-primary/80 transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={site.phoneHref} variant="secondary">
            {site.ctas.callNow}
          </Button>
          <Button href="/request">{site.ctas.requestService}</Button>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
