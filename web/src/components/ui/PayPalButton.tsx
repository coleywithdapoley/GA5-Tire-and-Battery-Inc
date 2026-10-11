import { site } from "@/content/site";
import { getPaypalUrl } from "@/lib/integrations";
import { cn } from "@/lib/cn";

type PayPalButtonProps = {
  className?: string;
  note?: boolean;
};

export function PayPalButton({ className, note = true }: PayPalButtonProps) {
  const href = getPaypalUrl() ?? site.paypalHref;

  return (
    <div className={cn("inline-flex flex-col items-stretch gap-2", className)}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0070ba] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#005ea6]"
      >
        {site.ctas.payWithPaypal}
      </a>
      {note ? (
        <p className="text-center text-xs leading-relaxed text-muted sm:text-left">
          {site.paypalNote}
        </p>
      ) : null}
    </div>
  );
}
