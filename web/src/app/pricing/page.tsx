import { PricingFeeBanner } from "@/components/sections/pricing/PricingFeeBanner";
import { PricingHero } from "@/components/sections/pricing/PricingHero";
import { PricingList } from "@/components/sections/pricing/PricingList";
import { PayPalButton } from "@/components/ui/PayPalButton";
import { pricingCopy } from "@/content/pricing";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = createPageMetadata({
  title: "Pricing",
  description:
    "Transparent mobile tire and battery pricing from GA5 Tire and Battery Inc in Detroit and Metro Detroit. $25 mobile service fee plus clear starting rates.",
  path: "/pricing",
  keywords: [
    "mobile tire service cost Detroit",
    "roadside assistance prices Metro Detroit",
    "jump start price Detroit",
    "GA5 Tire and Battery pricing",
  ],
});

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <PricingFeeBanner />
      <PricingList />
      <Section muted className="py-12 sm:py-14">
        <div className="mx-auto flex max-w-md flex-col items-center text-center">
          <h2 className="text-xl font-bold text-primary">Pay online</h2>
          <p className="mt-2 text-sm text-muted">
            Use PayPal for a deposit or invoice when GA5 asks you to.
          </p>
          <PayPalButton className="mt-5 w-full max-w-xs items-center" />
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted">
          {pricingCopy.disclaimer}
        </p>
        <p className="mt-8 text-center text-base text-primary">
          Ready to book?{" "}
          <Link href="/request" className="font-semibold text-accent hover:underline">
            {site.ctas.requestService}
          </Link>
          {" · "}
          <a href={site.phoneHref} className="font-semibold hover:underline">
            {site.phone}
          </a>
        </p>
      </Section>
    </>
  );
}
