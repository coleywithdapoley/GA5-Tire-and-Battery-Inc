"use client";

import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

const localServicePaths = ["/services", "/pricing", "/request"];

/** Shop actions on retail pages. Call and request only on local service pages. */
export function MobileActionBar() {
  const pathname = usePathname();
  const localService = localServicePaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/10 bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-6xl gap-2">
        {localService ? (
          <>
            <Button href={site.phoneHref} variant="secondary" className="min-h-11 flex-1 text-sm">
              {site.ctas.callNow}
            </Button>
            <Button href="/request" className="min-h-11 flex-1 text-sm">
              {site.ctas.requestService}
            </Button>
          </>
        ) : (
          <>
            <Button href="/shop/tires" className="min-h-11 flex-1 text-sm">
              {site.ctas.shopTires}
            </Button>
            <Button href="/contact" variant="secondary" className="min-h-11 flex-1 text-sm">
              {site.ctas.contactUs}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
