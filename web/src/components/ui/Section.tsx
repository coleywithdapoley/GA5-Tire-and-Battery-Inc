import { cn } from "@/lib/cn";

type SectionProps = {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  muted?: boolean;
};

export function Section({
  id,
  className,
  containerClassName,
  children,
  muted = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-10 sm:py-14",
        muted ? "bg-primary/[0.04]" : "bg-transparent",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
