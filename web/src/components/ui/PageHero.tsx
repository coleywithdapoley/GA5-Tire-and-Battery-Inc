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
        "relative overflow-hidden border-b border-primary/10 bg-gradient-to-br from-primary via-primary to-primary-dark py-8 text-white sm:py-12",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 90% 20%, rgba(200,16,46,0.35), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(255,255,255,0.08), transparent 50%)",
        }}
        aria-hidden
      />
      <div className="relative max-w-3xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
          {subtitle}
        </p>
        {children ? (
          <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap">
            {children}
          </div>
        ) : null}
      </div>
    </Section>
  );
}
