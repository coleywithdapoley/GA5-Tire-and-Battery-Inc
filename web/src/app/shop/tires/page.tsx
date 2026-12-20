
import Link from "next/link";
import { OrderRequestForm } from "@/components/sections/shop/OrderRequestForm";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { findStockedBrand } from "@/content/brands";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.shopTires.title,
  description: pageSeo.shopTires.description,
  path: pageSeo.shopTires.path,
  keywords: [...pageSeo.shopTires.keywords],
});

type ShopTiresPageProps = {
  searchParams: Promise<{ brand?: string }>;
};

export default async function ShopTiresPage({
  searchParams,
}: ShopTiresPageProps) {
  const params = await searchParams;
  const brand = findStockedBrand(params.brand);

  return (
    <>
      <PageHero
        eyebrow="SHOP TIRES ONLINE"
        title={brand ? `Shop ${brand.name} Tires` : "Find the Right Tires at the Right Price"}
        subtitle="Shop quality tires from trusted manufacturers. Order online, enjoy free shipping on eligible tire orders, or schedule convenient mobile installation in select areas."
      />

      <div className="bg-accent px-4 py-6 text-center text-white">
        <p className="text-2xl font-black tracking-wide sm:text-3xl">
          FREE NATIONWIDE TIRE SHIPPING
        </p>
        <p className="mt-2 text-sm font-medium sm:text-base">
          Shop online and have eligible tire orders delivered straight to your door.
        </p>
      </div>

      <Section className="py-8">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-primary/10 bg-white p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl">🚚</div>
            <h3 className="text-lg font-extrabold text-primary">
              Free Tire Shipping
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Convenient nationwide delivery on eligible tire orders.
            </p>
          </div>

          <div className="rounded-xl border border-primary/10 bg-white p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl">🏷️</div>
            <h3 className="text-lg font-extrabold text-primary">
              Deals & Manufacturer Rebates
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Explore current promotions and savings from participating manufacturers.
            </p>
            <Link
              href="/deals"
              className="mt-4 inline-block font-bold text-accent hover:underline"
            >
              View Current Offers
            </Link>
          </div>

          <div className="rounded-xl border border-primary/10 bg-white p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl">🔧</div>
            <h3 className="text-lg font-extrabold text-primary">
              Mobile Tire Installation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Let our mobile tire service come to your home or workplace in select Metro Detroit areas.
            </p>
            <Link
              href="/availability"
              className="mt-4 inline-block font-bold text-accent hover:underline"
            >
              Check Your Area
            </Link>
          </div>

        </div>
      </Section>

      <Section className="pt-4 pb-12 sm:pt-6">
        <div
          id="tire-search"
          className="mx-auto max-w-6xl scroll-mt-48"
        >
          <div className="mb-8 text-center">
            <p className="text-sm font-extrabold uppercase tracking-widest text-accent">
              Find Your Perfect Fit
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
              {brand
                ? `Find ${brand.name} Tires`
                : "Search Tires by Vehicle or Size"}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted">
              {brand
                ? `Browse available ${brand.name} tires, compare options, and choose the right tires for your vehicle.`
                : "Enter your vehicle information or tire size below to explore available tires, compare prices, and find the right fit for your vehicle and budget."}
            </p>
          </div>

          <div className="rounded-2xl border border-primary/10 bg-white p-3 shadow-sm sm:p-6">
            <TireSearchWidget
              brandId={brand?.tireWebId}
              brandName={brand?.name}
            />
          </div>

          <p className="mt-5 text-center text-sm leading-relaxed text-muted">
            Found the tires you need? Select Add To Cart and use the shopping
            cart in the header to continue to checkout.
          </p>
        </div>
      </Section>

      <Section className="bg-primary py-12">
        <div className="mx-auto max-w-5xl text-center text-white">

          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Your Tires. Your Choice.
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base text-white/90">
            Have your tires delivered to your door or check whether mobile
            installation is available in your area.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">

            <div className="rounded-2xl bg-white p-4 text-primary sm:p-6">
              <img
                src="/images/Nationwide%20Tire%20Delivery%20at%20Your%20Door.png"
                alt="Tires delivered directly to a customer's home"
                className="h-56 w-full rounded-xl object-cover"
                loading="lazy"
              />

              <h3 className="mt-5 text-2xl font-extrabold">
                Nationwide Tire Delivery
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Order your tires online and have them delivered to your
                preferred address. Free shipping is available on eligible
                tire orders.
              </p>

              <Link
                href="#tire-search"
                className="mt-6 block rounded-lg bg-accent px-6 py-4 text-base font-extrabold text-white hover:opacity-90"
              >
                SHOP TIRES NOW
              </Link>
            </div>

            <div className="rounded-2xl bg-white p-4 text-primary sm:p-6">
              <img
                src="/images/Mobile%20Tire%20Service%20in%20Action.png"
                alt="GA5 mobile tire installation service"
                className="h-56 w-full rounded-xl object-cover"
                loading="lazy"
              />

              <h3 className="mt-5 text-2xl font-extrabold">
                Mobile Tire Installation
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Skip the tire shop waiting room. Schedule convenient
                installation at your home or workplace in eligible
                service areas.
              </p>

              <Link
                href="/availability"
                className="mt-6 block rounded-lg bg-accent px-6 py-4 text-base font-extrabold text-white hover:opacity-90"
              >
                CHECK YOUR AREA
              </Link>
            </div>

          </div>
        </div>
      </Section>

      <Section className="py-12">
        <div className="mx-auto max-w-5xl rounded-2xl border border-primary/10 bg-surface-muted p-8 text-center sm:p-12">

          <p className="text-sm font-extrabold uppercase tracking-widest text-accent">
            More Ways to Save
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-primary">
            Don't Miss Current Tire Deals & Rebates
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Explore available manufacturer rebates, seasonal promotions,
            and special offers before purchasing your next set of tires.
            Eligibility and expiration dates vary by offer.
          </p>

          <Link
            href="/deals"
            className="mt-6 inline-block rounded-lg bg-accent px-10 py-4 text-base font-extrabold text-white hover:opacity-90"
          >
            VIEW DEALS & REBATES
          </Link>

        </div>
      </Section>

      <Section className="pt-0 pb-16">
        <div
          id="tire-request"
          className="mx-auto max-w-2xl scroll-mt-48 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8"
        >
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-primary">
            Can't Find the Tires You Need?
          </h2>

          <p className="mb-8 mt-3 text-center text-base leading-relaxed text-muted">
            Looking for a specific tire size, brand, or specialty tire?
            Send us a request and our team will help you explore available
            options.
          </p>

          <OrderRequestForm kind="tire" />
        </div>
      </Section>
    </>
  );
}

