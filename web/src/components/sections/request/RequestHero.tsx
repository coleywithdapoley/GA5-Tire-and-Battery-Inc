import { requestCopy } from "@/content/request";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export function RequestHero() {
  return (
    <PageHero
      eyebrow="Request service"
      title={requestCopy.heroTitle}
      subtitle={requestCopy.heroSubtitle}
    >
      <Button href={site.phoneHref} variant="secondary">
        {site.ctas.callNow}
      </Button>
      <Button href={site.smsHref} variant="ghost">
        {site.ctas.textShop}
      </Button>
      <Button href="/contact" variant="ghost">
        {site.ctas.contactUs}
      </Button>
    </PageHero>
  );
}
