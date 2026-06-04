import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

/** Sticky call/request actions on small screens — hidden on desktop where header CTAs are visible */
export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/10 bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-6xl gap-2">
        <Button href={site.phoneHref} variant="secondary" className="min-h-11 flex-1 text-sm">
          {site.ctas.callNow}
        </Button>
        <Button href="/request" className="min-h-11 flex-1 text-sm">
          {site.ctas.requestService}
        </Button>
      </div>
    </div>
  );
}
