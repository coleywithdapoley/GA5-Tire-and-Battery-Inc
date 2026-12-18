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
  menus?: boolean;
  onNavigate?: () => void;
};

function itemIsActive(href: string, pathname: string) {
  const path = href.split("#")[0];
  if (href.includes("#")) return false;
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function NavLinks({
  className,
  linkClassName,
  activeClassName = "text-accent",
  inactiveClassName = "text-primary/80 hover:text-accent",
  menus = false,
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav className={className} aria-label="Main">
      {site.nav.map((item) => {
        const children = "children" in item ? item.children : undefined;
        const active = itemIsActive(item.href, pathname);
        const classNameForLink = cn(
          "inline-flex items-center gap-1 text-sm font-semibold transition-colors",
          active ? activeClassName : inactiveClassName,
          linkClassName,
        );

        if (!menus || !children?.length) {
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={classNameForLink}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <div key={item.label} className="group relative">
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={classNameForLink}
            >
              {item.label}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Link>
            <div className="invisible absolute left-0 top-full z-50 min-w-48 pt-1 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="rounded-lg border border-primary/10 bg-white py-1 shadow-lg">
                {children.map((child) => (
                  <Link
                    key={child.href + child.label}
                    href={child.href}
                    onClick={onNavigate}
                    className="block px-4 py-2.5 text-sm font-semibold text-primary hover:bg-surface-muted hover:text-accent"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
