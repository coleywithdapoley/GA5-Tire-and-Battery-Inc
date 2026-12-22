import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";
import { TireCartButton } from "@/components/layout/TireCartButton";

function TruckIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M1 7h11v8H1zM12 10h5l3 3v2h-8z" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M14.7 6.3a4 4 0 0 0-5.6 5.6L3 18l3 3 6.1-6.1a4 4 0 0 0 5.6-5.6l-2.5 2.5-2-2z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M20 13.5 12.5 21a2 2 0 0 1-2.8 0L3 14.3V4h10.3z" />
      <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function TrustLink({
  href,
  label,
  icon,
  compact = false,
}: {
  href: string;
  label: ReactNode;
  icon: ReactNode;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={
        compact
          ? "flex min-w-0 items-center gap-1.5 text-[10px] font-bold leading-tight text-primary transition-colors hover:text-accent"
          : "flex w-[9.25rem] shrink-0 items-center gap-2 px-3 text-[12px] font-extrabold leading-[1.15] text-primary transition-colors hover:text-accent"
      }
    >
      <span className="shrink-0 text-accent">
        {icon}
      </span>

      <span className={compact ? "min-w-0" : "whitespace-normal"}>
        {label}
      </span>
    </Link>
  );
}

function FreeShippingLink({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <Link
      href="/shop/tires"
      className={
        compact
          ? "flex min-w-0 items-center gap-1.5"
          : "flex shrink-0 items-center gap-2.5 px-3"
      }
    >
      <span className="shrink-0 text-accent">
        <TruckIcon />
      </span>

      <span className="min-w-0">
        <span
          className={
            compact
              ? "block text-[11px] font-extrabold leading-tight text-accent"
              : "block text-[15px] font-extrabold leading-tight text-accent"
          }
        >
          FREE SHIPPING
        </span>

        <span
          className={
            compact
              ? "block text-[9px] font-bold leading-tight text-primary"
              : "block text-[11px] font-bold leading-tight text-primary"
          }
        >
          Nationwide Tire Delivery
        </span>

        <span className="block text-[9px] font-medium leading-tight text-muted">
          Eligible tire orders
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-white shadow-sm">

      {/* MAIN HEADER */}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 py-2 lg:flex lg:gap-4">

          {/* MOBILE MENU */}

          <div className="lg:hidden">
            <MobileNav />
          </div>

          {/* GA5 COMPANY LOGO */}

          <Link
            href="/"
            aria-label="GA5 Tire and Battery Home"
            className="justify-self-center lg:shrink-0"
          >
            <Image
              src="/images/ga5-header-logo.png"
              alt="GA5 Tire & Battery Inc."
              width={1774}
              height={887}
              sizes="(min-width: 1024px) 170px, (min-width: 640px) 128px, 104px"
              className="h-[3.25rem] w-auto object-contain sm:h-16 lg:h-[5rem]"
              priority
            />
          </Link>

          {/* DESKTOP TRUST INFORMATION */}

          <div className="hidden items-center lg:flex">

            <FreeShippingLink />

            <span
              className="h-8 w-px bg-primary/20"
              aria-hidden
            />

            <TrustLink
              href="/services"
              icon={<WrenchIcon />}
              label="Mobile Installation (Select Areas)"
            />

            <span
              className="h-8 w-px bg-primary/20"
              aria-hidden
            />

            <TrustLink
              href="/shop/tires"
              icon={<ShieldIcon />}
              label="Quality Tires & Batteries"
            />

          </div>

          {/* CUSTOMER CONTACT AND SHOPPING CART */}

          <div className="flex items-center justify-end gap-1 sm:gap-3 lg:ml-auto lg:gap-0">

            <span
              className="mx-3 hidden h-8 w-px bg-primary/20 lg:block"
              aria-hidden
            />

            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 text-primary transition-colors hover:text-accent lg:flex"
            >
              <span className="text-accent">
                <PhoneIcon />
              </span>

              <span>
                <span className="block text-base font-extrabold leading-none">
                  {site.phone}
                </span>

                <span className="text-[11px] font-semibold text-muted">
                  Call or Text
                </span>
              </span>
            </a>

            <span
              className="mx-3 hidden h-8 w-px bg-primary/20 lg:block"
              aria-hidden
            />

            <Link
              href="/shop/tires#tire-search"
              className="inline-flex h-11 w-11 items-center justify-center text-primary transition-colors hover:text-accent lg:hidden"
              aria-label="Search tires"
            >
              <SearchIcon />
            </Link>

            <TireCartButton iconOnly />

          </div>
        </div>
      </div>

      {/* CENTERED DESKTOP NAVIGATION */}

      <div className="hidden bg-primary lg:block">

        <NavLinks
          menus
          className="mx-auto flex max-w-7xl items-stretch justify-center overflow-visible px-2"
          linkClassName="shrink-0 px-4 py-3 text-[13px] xl:px-5 xl:text-sm"
          activeClassName="bg-accent text-white"
          inactiveClassName="text-white hover:bg-white/10"
        />

      </div>

      {/* MOBILE PROMOTIONAL INFORMATION */}

      <div className="grid grid-cols-3 gap-2 border-t border-primary/10 px-3 py-2 lg:hidden">

        <FreeShippingLink compact />

        <TrustLink
          compact
          href="/services"
          icon={<WrenchIcon />}
          label="Mobile Installation (Select Areas)"
        />

        <TrustLink
          compact
          href="/deals"
          icon={<TagIcon />}
          label="Deals & Rebates"
        />

      </div>

    </header>
  );
}
