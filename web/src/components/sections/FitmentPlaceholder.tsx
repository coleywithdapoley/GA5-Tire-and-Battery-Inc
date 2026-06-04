import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FitmentPlaceholder() {
  return (
    <Section muted id="fitment">
      <div className="rounded-2xl border border-dashed border-primary/20 bg-white px-6 py-10 text-center sm:px-10">
        <SectionHeader
          title="Find the right tire size"
          subtitle="Vehicle fitment lookup is coming soon. Until then, call us with your year, make, and model — or check the tire size on your door jamb."
          align="center"
          className="mx-auto mb-0"
        />
        <p className="mx-auto mt-4 max-w-lg text-sm text-muted">
          Placeholder for a future tire finder tool. We will help you match tires
          to your vehicle without the guesswork.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={site.phoneHref} variant="secondary">
            {site.ctas.callNow}
          </Button>
          <Button href="/request" variant="ghost">
            {site.ctas.requestService}
          </Button>
        </div>
      </div>
    </Section>
  );
}
