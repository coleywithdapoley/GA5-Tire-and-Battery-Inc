"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

type NavLinksProps = {
  className?: string;
  linkClassName?: string;
  activeClassName?: string;
  inactiveClassName?: string;
  onNavigate?: () => void;
};

export function NavLinks({
  className,
  linkClassName,
  activeClassName = "text-accent",
  inactiveClassName = "text-primary/80 hover:text-accent",
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav className={className} aria-label="Main">
      {site.nav.map((item) => {
        const path = item.href.split("#")[0];
        const active = item.href.includes("#")
          ? false
          : path === "/"
            ? pathname === "/"
            : pathname === path || pathname.startsWith(`${path}/`);

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "text-sm font-semibold transition-colors",
              active ? activeClassName : inactiveClassName,
              linkClassName,
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
