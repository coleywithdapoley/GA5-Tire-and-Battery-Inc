import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: PageHeroProps) {
  return (
    <Section
      className={cn(
        "relative overflow-hidden border-b border-primary/10 bg-white py-8 text-primary sm:py-12",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 50% at 95% 0%, rgba(200,16,46,0.08), transparent 50%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(11,31,58,0.04), transparent 45%)",
        }}
        aria-hidden
      />
      <div className="relative max-w-3xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-display text-xl font-extrabold uppercase leading-tight tracking-tight text-primary sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:mt-3 sm:text-base">
          {subtitle}
        </p>
        {children ? (
          <div className="mt-4 flex flex-row flex-wrap items-center gap-2 sm:mt-7 sm:gap-2.5">
            {children}
          </div>
        ) : null}
      </div>
    </Section>
  );
}
