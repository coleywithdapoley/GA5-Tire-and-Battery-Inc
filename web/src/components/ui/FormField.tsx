import { cn } from "@/lib/cn";

export const inputClassName =
  "mt-1.5 w-full rounded-lg border border-primary/15 bg-white px-3 py-2.5 text-sm text-primary outline-none ring-accent focus:ring-2";

type FormFieldProps = {
  label: string;
  htmlFor: string;
  required?: boolean;
  helper?: string;
  children: React.ReactNode;
  className?: string;
};

export function FormField({
  label,
  htmlFor,
  required = false,
  helper,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn(className)}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-primary">
        {label}
        {required ? (
          <span className="ml-1 text-accent" aria-hidden>
            *
          </span>
        ) : null}
        <span className="sr-only">{required ? " (required)" : ""}</span>
        {children}
      </label>
      {helper ? (
        <p className="mt-1.5 text-xs leading-relaxed text-muted">{helper}</p>
      ) : null}
    </div>
  );
}
