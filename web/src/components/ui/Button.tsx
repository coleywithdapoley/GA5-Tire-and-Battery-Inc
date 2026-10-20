import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-dark shadow-sm",
  secondary:
    "border border-primary/20 bg-white text-primary hover:bg-surface-muted",
  ghost: "text-primary hover:bg-surface-muted",
};

type SharedProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = SharedProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = SharedProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button({
  variant = "primary",
  className,
  children,
  href,
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-bold transition-colors sm:min-h-12 sm:px-6",
    variantClasses[variant],
    className,
  );

  if (href) {
    const linkProps = props as Omit<ButtonAsLink, keyof SharedProps | "href">;
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("tel") ||
      href.startsWith("sms") ||
      href.startsWith("mailto");
    if (isExternal) {
      return (
        <a href={href} className={classes} {...linkProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const { type = "button", disabled, ...buttonProps } = props as ButtonAsButton;
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(classes, disabled && "cursor-not-allowed opacity-60")}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
