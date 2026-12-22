"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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

  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const navRef = useRef<HTMLElement>(null);

  function handleNavigate() {
    setOpenMenu(null);
    onNavigate?.();
  }

  useEffect(() => {
    if (!menus) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    }

    function handleScroll() {
      setOpenMenu(null);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [menus]);

  return (
    <nav
      ref={navRef}
      className={className}
      aria-label="Main"
    >
      {site.nav.map((item, index) => {
        const children =
          "children" in item
            ? item.children
            : undefined;

        const active =
          itemIsActive(item.href, pathname) ||
          Boolean(
            children?.some((child) =>
              itemIsActive(child.href, pathname)
            )
          );

        const isOpen = openMenu === item.label;

        const menuId = `desktop-nav-menu-${index}`;

        const classNameForLink = cn(
          "inline-flex items-center justify-center gap-1.5 whitespace-nowrap text-sm font-semibold transition-colors",
          active ? activeClassName : inactiveClassName,
          linkClassName
        );

        if (!menus || !children?.length) {
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={handleNavigate}
              aria-current={
                itemIsActive(item.href, pathname)
                  ? "page"
                  : undefined
              }
              className={classNameForLink}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <div
            key={item.label}
            className="relative flex items-stretch"
            onMouseEnter={() =>
              setOpenMenu(item.label)
            }
            onMouseLeave={() =>
              setOpenMenu(null)
            }
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null
                )
              ) {
                setOpenMenu(null);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={menuId}
              className={cn(
                classNameForLink,
                "cursor-pointer",
                isOpen && "bg-accent text-white"
              )}
              onClick={() =>
                setOpenMenu((current) =>
                  current === item.label
                    ? null
                    : item.label
                )
              }
            >
              {item.label}

              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <div
              id={menuId}
              hidden={!isOpen}
              className="absolute left-1/2 top-full z-50 w-max min-w-[220px] max-w-[280px] -translate-x-1/2 pt-1"
            >
              <div className="overflow-hidden rounded-b-xl rounded-t-md border border-primary/10 border-t-4 border-t-accent bg-white py-1 shadow-xl">

                {!children.some(
                  (child) => child.href === item.href
                ) && (
                  <Link
                    href={item.href}
                    onClick={handleNavigate}
                    aria-current={
                      itemIsActive(item.href, pathname)
                        ? "page"
                        : undefined
                    }
                    className="block border-b border-primary/10 px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-accent hover:text-white"
                  >
                    {item.label} Overview
                  </Link>
                )}

                {children.map((child) => {
                  const childActive = itemIsActive(
                    child.href,
                    pathname
                  );

                  return (
                    <Link
                      key={child.href + child.label}
                      href={child.href}
                      onClick={handleNavigate}
                      aria-current={
                        childActive ? "page" : undefined
                      }
                      className={cn(
                        "block border-b border-primary/5 px-5 py-3 text-sm font-semibold leading-relaxed transition-colors last:border-b-0",
                        childActive
                          ? "bg-accent text-white"
                          : "text-primary hover:bg-accent hover:text-white"
                      )}
                    >
                      {child.label}
                    </Link>
                  );
                })}

              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
