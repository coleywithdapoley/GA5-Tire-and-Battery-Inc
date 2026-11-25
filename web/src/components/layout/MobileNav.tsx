"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { NavLinks } from "@/components/layout/NavLinks";
import { cn } from "@/lib/cn";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-primary/15 text-primary"
      >
        <span className="sr-only">Toggle menu</span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <div
        id="mobile-menu"
        className={cn(
          "absolute left-0 right-0 top-full border-b border-primary/10 bg-white px-4 py-4 shadow-lg",
          open ? "block" : "hidden",
        )}
      >
        <NavLinks
          className="flex flex-col gap-1"
          linkClassName="rounded-lg px-3 py-2.5"
          onNavigate={() => setOpen(false)}
        />
        <div className="mt-4 border-t border-primary/10 pt-4">
          <a
            href={site.phoneHref}
            className="block text-center text-sm font-bold text-primary"
          >
            Call {site.phone}
          </a>
          <Button href="/shop/tires" className="mt-3 w-full">
            {site.ctas.shopTires}
          </Button>
          <Button href="/request" variant="secondary" className="mt-2 w-full">
            {site.ctas.roadsideHelp}
          </Button>
        </div>
      </div>
    </div>
  );
}
