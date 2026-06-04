import { contactCopy } from "@/content/contact";
import { Section } from "@/components/ui/Section";

export function ContactTrust() {
  return (
    <Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <article className="rounded-xl border border-primary/10 bg-surface-muted p-6 sm:p-8">
          <h2 className="text-xl font-bold text-primary">
            {contactCopy.trustTitle}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {contactCopy.trustBody}
          </p>
        </article>
        <article className="rounded-xl border border-accent/20 bg-accent/5 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-primary">
            {contactCopy.serviceAreaTitle}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {contactCopy.serviceAreaBody}
          </p>
        </article>
      </div>
    </Section>
  );
}
