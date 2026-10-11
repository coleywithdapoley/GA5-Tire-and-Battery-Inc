import { requestCopy } from "@/content/request";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";

export function RequestHero() {
  return (
    <PageHero
      eyebrow="We come to you"
      title={requestCopy.heroTitle}
      subtitle={requestCopy.heroSubtitle}
    >
      <a
        href={site.phoneHref}
        className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
      >
        Call {site.phone}
      </a>
    </PageHero>
  );
}
