"use client";

import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

/** Sticky actions on small screens — context changes on the request page */
export function MobileActionBar() {
  const pathname = usePathname();
  const onRequest = pathname === "/request";

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/10 bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-6xl gap-2">
        <Button
          href={site.phoneHref}
          className="min-h-11 flex-1 text-sm"
          variant={onRequest ? "primary" : "secondary"}
        >
          {site.ctas.callNow}
        </Button>
        {onRequest ? (
          <Button
            href={site.smsHref}
            variant="secondary"
            className="min-h-11 flex-1 text-sm"
          >
            {site.ctas.textShop}
          </Button>
        ) : (
          <Button href="/request" className="min-h-11 flex-1 text-sm">
            {site.ctas.requestService}
          </Button>
        )}
      </div>
    </div>
  );
}
