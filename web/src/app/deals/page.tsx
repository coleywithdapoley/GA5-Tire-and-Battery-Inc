import Image from "next/image";
import Link from "next/link";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
import {
  pricingCopy,
  mountBalanceTiers,
  mobileServiceFeeAmount,
  batteryInstallationPromo,
} from "@/content/pricing";
import { site } from "@/content/site";
import { getActiveTireOffers } from "@/content/tireOffers";
import { requestHref } from "@/lib/requestLinks";
import { createPageMetadata, pageSeo } from "@/lib/seo";

// Evaluate the advertised offer dates on each page request.
export const dynamic = "force-dynamic";

export const metadata = {
  ...createPageMetadata({
    title: pageSeo.deals.title,
    description: pageSeo.deals.description,
    path: pageSeo.deals.path,
    keywords: [...pageSeo.deals.keywords],
  }),
  title: {
    absolute: `${pageSeo.deals.title} | ${site.name}`,
  },
};

const rebateSteps = [
  {
    number: "01",
    title: "Find Your Offer",
    description:
      "Explore available manufacturer rebates. Review qualifying tire models, purchase dates, quantities and eligibility requirements.",
  },
  {
    number: "02",
    title: "Purchase Your Tires",
    description:
      "Search for compatible tires and complete a qualifying purchase. Keep your order confirmation and purchase receipt.",
  },
  {
    number: "03",
    title: "Submit Your Rebate",
    description:
      "Follow the manufacturer's submission instructions. Some offers require an online application or a mail-in rebate form.",
  },
  {
    number: "04",
    title: "Receive Your Savings",
    description:
      "Once your submission is reviewed and approved, the manufacturer issues your rebate according to the offer terms.",
  },
];

const savingsTips = [
  {
    category: "TIRE SAVINGS",
    title: "Check Your Tire Pressure Monthly",
    description:
      "Properly inflated tires can help improve fuel efficiency, reduce unnecessary tire wear and support safer driving. Always follow your vehicle manufacturer's recommended tire pressure.",
  },
  {
    category: "TIRE MAINTENANCE",
    title: "Regular Tire Rotations Can Help",
    description:
      "Rotating your tires according to your vehicle manufacturer's recommendations can help promote more even tread wear and extend useful tire life.",
  },
  {
    category: "BATTERY FACT",
    title: "Car Batteries Typically Last 3–5 Years",
    description:
      "Battery life varies depending on climate, driving habits and vehicle electrical demands. Testing an aging battery can help you identify potential problems before a breakdown.",
  },
  {
    category: "BATTERY MAINTENANCE",
    title: "Cold Weather Can Affect Battery Performance",
    description:
      "Cold temperatures reduce available battery power while your engine may require more power to start. Consider having your battery tested before winter weather arrives.",
  },
];

const rebateFaqs = [
  {
    question: "Are manufacturer rebates automatically applied at checkout?",
    answer:
      "Not necessarily. Many manufacturer rebates require a separate submission after your purchase. Always review the specific offer instructions before ordering.",
  },
  {
    question: "Do I have to purchase four tires to qualify?",
    answer:
      "Many tire rebates require the purchase of four qualifying tires, but requirements vary. Review the individual manufacturer's terms for eligible products and quantities.",
  },
  {
    question: "Can I combine multiple promotions?",
    answer:
      "Some offers may be combined, while others have restrictions. Eligibility depends on the manufacturer's terms and any applicable GA5 promotional conditions.",
  },
  {
    question: "How long does it take to receive my rebate?",
    answer:
      "Processing times vary by manufacturer and promotion. Refer to the official rebate instructions for estimated processing and delivery times.",
  },
  {
    question: "Do I need to keep my purchase receipt?",
    answer:
      "Yes. Keep your invoice, order confirmation and any other required documentation until your rebate has been processed.",
  },
  {
    question: "Can I receive free shipping and a manufacturer rebate?",
    answer:
      "Eligible tire orders may qualify for free shipping in addition to a manufacturer rebate, provided all applicable shipping and promotional requirements are met.",
  },
  {
    question: "Are battery promotions available nationwide?",
    answer:
      "Battery product availability and promotional eligibility may vary. Mobile battery installation is limited to eligible service areas in Metro Detroit.",
  },
  {
    question: "Who approves and issues manufacturer rebates?",
    answer:
      "Manufacturer-sponsored rebates are generally reviewed and fulfilled by the manufacturer or its designated rebate administrator. GA5 does not guarantee approval of a rebate submission.",
  },
];

export default function DealsPage() {
  const activeOffers = getActiveTireOffers();
  const fourTirePackage = mountBalanceTiers[3];

  return (
    <div style={{ background: "#FFFFFF", color: "#0B1D35" }}>

      {/* MAIN PROMOTIONAL HERO */}

      <section
        className="w-full"
        style={{ background: "#0B1D35", color: "#FFFFFF" }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:px-10 lg:py-20">

          <div>
            <p className="text-sm font-black uppercase tracking-widest text-[#FF6478]">
              GA5 SAVINGS CENTER
            </p>

            <h1 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Big Savings. More Miles.
            </h1>

            <p className="mt-6 text-xl font-bold text-white">
              Tire Deals, Manufacturer Rebates & Battery Offers
            </p>

            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#DCE5F0]">
              Get more value from your next automotive purchase.
              Explore available manufacturer rebates, seasonal
              promotions, tire savings and battery offers from
              GA5 Tire & Battery.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                href="#manufacturer-rebates"
                className="rounded-lg px-8 py-4 text-lg font-extrabold text-white hover:opacity-90"
                style={{ background: "#CF1235" }}
              >
                EXPLORE TIRE OFFERS
              </Link>

              <Link
                href="#battery-offers"
                className="rounded-lg border-2 border-white px-8 py-4 text-lg font-extrabold text-white hover:bg-white/10"
              >
                BATTERY OFFERS
              </Link>

            </div>
          </div>

          <img
            src="/images/Performance Tire Showcase.png"
            alt="Quality automotive tires available from GA5"
            className="w-full rounded-2xl object-cover shadow-xl"
            fetchPriority="high"
          />

        </div>
      </section>

      {/* FREE SHIPPING BANNER */}

      <section
        className="px-5 py-7 text-center"
        style={{ background: "#CF1235", color: "#FFFFFF" }}
      >
        <h2 className="text-2xl font-black uppercase text-white sm:text-3xl">
          FREE NATIONWIDE TIRE SHIPPING
        </h2>

        <p className="mt-2 text-base font-medium text-white sm:text-lg">
          More ways to save with free shipping on eligible tire orders.
        </p>
      </section>

      {/* EXISTING MANUFACTURER REBATES */}

      <section
        id="manufacturer-rebates"
        className="scroll-mt-48 px-5 py-16 lg:px-10"
        style={{ background: "#FFFFFF", color: "#0B1D35" }}
      >
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-widest text-[#B91030]">
              MANUFACTURER & GA5 SAVINGS
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#0B1D35] sm:text-5xl">
              Featured Deals & Installation Offers
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-[#34465B]">
              Explore manufacturer rebates and GA5 installation promotions.
              Always confirm offer availability, product eligibility and
              purchase requirements before placing your order.
            </p>
          </div>

          {activeOffers.length === 0 && (
            <div className="mx-auto mt-8 max-w-3xl rounded-xl border border-primary/15 bg-surface-muted p-5 text-center">
              <p className="font-bold text-primary">
                No manufacturer rebates are currently listed.
              </p>
              <p className="mt-2 text-sm text-muted">
                Check back for new offers or explore the GA5 installation promotions below.
              </p>
            </div>
          )}

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {activeOffers.map((offer) => (
              <article
                key={offer.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-md"
              >

                <div
                  className="px-6 py-4 text-center"
                  style={{ background: "#0B1D35" }}
                >
                  <p className="text-sm font-black uppercase tracking-wider text-white">
                    MANUFACTURER REBATE
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-7">

                  <Image
                    src={offer.logo}
                    alt={`${offer.brand} logo`}
                    width={250}
                    height={60}
                    className="h-12 w-auto max-w-[13rem] object-contain object-left"
                  />

                  <h3 className="mt-6 text-3xl font-black uppercase text-[#B91030] sm:text-4xl">
                    {offer.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#34465B]">
                    {offer.detail}
                  </p>

                  <div
                    className="mb-6 mt-5 rounded-lg p-4"
                    style={{ background: "#E3EAF2" }}
                  >
                    <p className="text-sm font-bold text-[#0B1D35]">
                      Offer Dates
                    </p>

                    <p className="mt-1 text-sm text-[#34465B]">
                      {offer.dates}
                    </p>
                  </div>

                  <Link
                    href="#tire-search"
                    className="mt-auto block rounded-lg px-6 py-4 text-center text-base font-extrabold text-white hover:opacity-90"
                    style={{ background: "#CF1235" }}
                  >
                    SHOP TIRES
                  </Link>

                  <p className="mt-3 text-center text-xs leading-relaxed text-[#34465B]">
                    Manufacturer terms and restrictions apply.
                    Confirm eligibility before purchasing.
                  </p>

                </div>
              </article>
            ))}

            {/* FOUR-TIRE INSTALLATION OFFER */}

            <article className="flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-md">
              <div className="bg-[#CF1235] px-6 py-4 text-center">
                <p className="text-sm font-black uppercase tracking-wider text-white">
                  GA5 Installation Offer
                </p>
              </div>

              <img
                src="/images/pricing-four-tires.png"
                alt="Four tires ready for professional installation"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />

              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-2xl font-black text-primary">
                  Four-Tire Installation
                </h3>
                <p className="mt-4 text-4xl font-black text-[#B91030]">
                  ${fourTirePackage.installation}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#34465B]">
                  Standard mounting, balancing and installation of four tires.
                </p>

                <div className="my-5 rounded-lg bg-surface-muted p-4 text-sm">
                  <p className="flex justify-between gap-2 text-primary">
                    <span>Mobile service fee</span>
                    <strong>${mobileServiceFeeAmount}</strong>
                  </p>
                  <p className="mt-3 border-t border-primary/10 pt-3 font-bold text-primary">
                    Starting service total
                  </p>
                  <p className="mt-1 text-3xl font-black text-[#B91030]">
                    ${fourTirePackage.total}
                  </p>
                  <p className="mt-3 font-bold text-primary">
                    Tires sold separately.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Additional travel or nonstandard service charges may apply.
                  </p>
                </div>

                <Link
                  href={requestHref("mount-balance", { quantity: 4 }) + "#service-request"}
                  className="mt-auto block rounded-lg bg-[#CF1235] px-6 py-4 text-center font-extrabold text-white hover:opacity-90"
                >
                  Request Installation
                </Link>
                <Link
                  href="/shop/tires"
                  className="mt-3 block rounded-lg border border-primary/20 px-6 py-3 text-center font-bold text-primary hover:bg-surface-muted"
                >
                  Shop Tires
                </Link>
              </div>
            </article>

            {/* QUALIFYING BATTERY PURCHASE OFFER */}

            <article className="flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-md">
              <div className="bg-[#CF1235] px-6 py-4 text-center">
                <p className="text-sm font-black uppercase tracking-wider text-white">
                  GA5 Battery Offer
                </p>
              </div>

              <img
                src={batteryInstallationPromo.image}
                alt="Professional automotive battery installation"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />

              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-2xl font-black text-primary">
                  Battery Installation
                </h3>
                <p className="mt-4 text-4xl font-black text-[#B91030]">
                  FREE
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#34465B]">
                  {batteryInstallationPromo.description}
                </p>

                <div className="my-5 rounded-lg bg-surface-muted p-4 text-sm">
                  <p className="flex justify-between gap-2 text-primary">
                    <span>Mobile service fee</span>
                    <strong>${mobileServiceFeeAmount}</strong>
                  </p>
                  <p className="mt-3 border-t border-primary/10 pt-3 font-bold text-primary">
                    Starting service total
                  </p>
                  <p className="mt-1 text-3xl font-black text-[#B91030]">
                    ${batteryInstallationPromo.total}
                  </p>
                  <p className="mt-3 font-bold text-primary">
                    Battery sold separately.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {batteryInstallationPromo.terms}
                  </p>
                </div>

                <Link
                  href="/shop/batteries#battery-request"
                  className="mt-auto block rounded-lg bg-[#CF1235] px-6 py-4 text-center font-extrabold text-white hover:opacity-90"
                >
                  Redeem Battery Offer
                </Link>
                <Link
                  href="/availability"
                  className="mt-3 block rounded-lg border border-primary/20 px-6 py-3 text-center font-bold text-primary hover:bg-surface-muted"
                >
                  Check Your Area
                </Link>
              </div>
            </article>

          </div>

          <p className="mx-auto mt-8 max-w-4xl text-center text-sm leading-relaxed text-[#34465B]">
            Manufacturer rebates are subject to qualifying products,
            purchase dates, submission deadlines and other restrictions.
            Featured offers may expire or change without notice.
          </p>

        </div>
      </section>

      {/* HOW REBATES WORK */}

      <section
        className="px-5 py-16 lg:px-10"
        style={{ background: "#E3EAF2", color: "#0B1D35" }}
      >
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-widest text-[#B91030]">
              UNDERSTANDING YOUR SAVINGS
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              How Do Manufacturer Rebates Work?
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-[#34465B]">
              A manufacturer rebate is an opportunity to receive
              additional savings on a qualifying purchase.
              Follow these four simple steps.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {rebateSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-white p-7 shadow-sm"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full text-xl font-black text-white"
                  style={{ background: "#CF1235" }}
                >
                  {step.number}
                </div>

                <h3 className="mt-5 text-xl font-black text-[#0B1D35]">
                  {step.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#34465B]">
                  {step.description}
                </p>
              </div>
            ))}

          </div>

          <div
            className="mt-10 rounded-xl p-6 text-center"
            style={{ background: "#0B1D35", color: "#FFFFFF" }}
          >
            <p className="text-xl font-black text-white">
              Don't Leave Your Savings Behind!
            </p>

            <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-[#DCE5F0]">
              A qualifying purchase alone may not complete your rebate.
              Remember to submit all required documents before the
              manufacturer's submission deadline.
            </p>
          </div>

        </div>
      </section>

      {/* BATTERY PROMOTIONS */}

      <section
        id="battery-offers"
        className="scroll-mt-48 px-5 py-16 lg:px-10"
        style={{ background: "#0B1D35", color: "#FFFFFF" }}
      >
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>
              <p className="text-sm font-black uppercase tracking-widest text-[#FF6478]">
                DON'T FORGET YOUR BATTERY
              </p>

              <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">
                Power Up. Spend Less.
              </h2>

              <p className="mt-5 text-lg leading-relaxed text-[#DCE5F0]">
                Your battery powers more than just your engine.
                From starting your vehicle to supporting essential
                electrical systems, a dependable battery is an
                important part of everyday driving.
              </p>

              <p className="mt-4 text-lg leading-relaxed text-[#DCE5F0]">
                Explore automotive battery options and available
                promotions. Convenient mobile battery installation
                is available in select Metro Detroit areas.
              </p>

              <ul className="mt-6 space-y-3 text-base font-semibold text-white">
                <li>✓ Quality automotive battery options</li>
                <li>✓ Convenient mobile installation</li>
                <li>✓ Available promotional savings</li>
                <li>✓ Help finding the right battery</li>
              </ul>

              <Link
                href="/shop/batteries#battery-request"
                className="mt-8 inline-block rounded-lg px-10 py-4 text-lg font-extrabold text-white hover:opacity-90"
                style={{ background: "#CF1235" }}
              >
                REDEEM MY COUPON
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white text-[#0B1D35] shadow-xl">

              <div
                className="px-6 py-5 text-center"
                style={{ background: "#CF1235" }}
              >
                <p className="text-base font-black uppercase tracking-wide text-white">
                  FEATURED BATTERY PROMOTION
                </p>
              </div>

              <div className="p-8">

                <p className="text-sm font-black uppercase tracking-widest text-[#B91030]">
                  MOBILE BATTERY INSTALLATION
                </p>

                <h3 className="mt-4 text-3xl font-black text-[#0B1D35] sm:text-4xl">
                  {pricingCopy.boxPromoTitle}
                </h3>

                <p className="mt-5 text-lg leading-relaxed text-[#34465B]">
                  {pricingCopy.boxPromoBody}
                </p>

                <div
                  className="mt-6 rounded-lg p-5"
                  style={{ background: "#E3EAF2" }}
                >
                  <p className="font-black text-[#0B1D35]">
                    Eligible Installation Areas
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-[#34465B]">
                    {site.serviceAreaCitiesPlain}.
                  </p>
                </div>

                <Link
                  href="/availability"
                  className="mt-6 block rounded-lg px-6 py-4 text-center text-lg font-extrabold text-white hover:opacity-90"
                  style={{ background: "#0B1D35" }}
                >
                  CHECK YOUR AREA
                </Link>

                <p className="mt-4 text-center text-xs leading-relaxed text-[#34465B]">
                  Promotional terms, product eligibility and
                  service area restrictions apply.
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EDUCATIONAL TIRE AND BATTERY FACTS */}

      <section
        className="px-5 py-16 lg:px-10"
        style={{ background: "#FFFFFF", color: "#0B1D35" }}
      >
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-widest text-[#B91030]">
              SMARTER AUTOMOTIVE SHOPPING
            </p>

            <h2 className="mt-3 text-4xl font-black sm:text-5xl">
              Did You Know?
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-[#34465B]">
              Saving money isn't just about finding a great deal.
              Proper tire and battery maintenance can help you
              get more value from your purchase.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">

            {savingsTips.map((tip) => (
              <article
                key={tip.title}
                className="rounded-xl border-l-4 p-7"
                style={{
                  background: "#E3EAF2",
                  borderColor: "#CF1235",
                }}
              >
                <p className="text-xs font-black uppercase tracking-widest text-[#B91030]">
                  {tip.category}
                </p>

                <h3 className="mt-3 text-2xl font-black text-[#0B1D35]">
                  {tip.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#34465B]">
                  {tip.description}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* TIRE SEARCH SECTION */}

      <section
        className="w-full min-w-0 py-16"
        style={{ background: "#E3EAF2", color: "#0B1D35" }}
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="mb-10 text-center">
            <p className="text-sm font-black uppercase tracking-widest text-[#B91030]">
              FIND YOUR NEXT SET OF TIRES
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              Ready to Start Saving?
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-[#34465B]">
              Search by vehicle or tire size, compare available
              options and find tires that fit your driving needs
              and budget.
            </p>
          </div>

        </div>

        <div className="w-full min-w-0 max-w-none">
            <div className="min-w-0 w-full">
              <TireSearchWidget />

              <p className="mt-5 text-center text-sm leading-relaxed text-[#34465B]">
                Add your selected tires to your cart and
                continue to checkout when you're ready.
              </p>
            </div>

        </div>

        <div className="mx-auto mt-10 max-w-3xl px-5 lg:px-10">
            <div>
              <img
                src="/images/Glossy Trio of Performance Tires.png"
                alt="Selection of automotive tires available to shop online"
                className="w-full rounded-2xl object-cover"
                loading="lazy"
              />

              <h3 className="mt-6 text-2xl font-black">
                Shop Smart. Drive Confidently.
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#34465B]">
                Compare available tire brands and prices before
                making your purchase. If you're shopping for a
                manufacturer rebate, confirm that your selected
                tire model qualifies for the promotion.
              </p>

              <Link
                href="/shop/tires"
                className="mt-6 inline-block rounded-lg px-8 py-4 text-base font-extrabold text-white hover:opacity-90"
                style={{ background: "#0B1D35" }}
              >
                EXPLORE ALL TIRES
              </Link>
            </div>

        </div>
      </section>

      {/* DELIVERY AND INSTALLATION REMINDER */}

      <section
        className="px-5 py-14 lg:px-10"
        style={{ background: "#0B1D35", color: "#FFFFFF" }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

          <img
            src="/images/Nationwide Tire Delivery at Your Door.png"
            alt="Convenient nationwide tire delivery"
            className="w-full rounded-2xl object-cover"
            loading="lazy"
          />

          <div>
            <p className="text-sm font-black uppercase tracking-widest text-[#FF6478]">
              MORE CONVENIENCE. MORE VALUE.
            </p>

            <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">
              Savings Delivered to Your Door.
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-[#DCE5F0]">
              Shop online without visiting a traditional tire store.
              Enjoy free nationwide shipping on eligible tire orders,
              or explore mobile tire and battery installation in
              select Metro Detroit areas.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">

              <Link
                href="/shop/tires"
                className="rounded-lg px-8 py-4 text-base font-extrabold text-white hover:opacity-90"
                style={{ background: "#CF1235" }}
              >
                SHOP TIRES
              </Link>

              <Link
                href="/availability"
                className="rounded-lg border-2 border-white px-8 py-4 text-base font-extrabold text-white hover:bg-white/10"
              >
                CHECK INSTALLATION
              </Link>

            </div>
          </div>

        </div>
      </section>

      {/* REBATE FAQ */}

      <section
        className="px-5 py-16 lg:px-10"
        style={{ background: "#FFFFFF", color: "#0B1D35" }}
      >
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 text-center">
            <p className="text-sm font-black uppercase tracking-widest text-[#B91030]">
              SHOP WITH CONFIDENCE
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              Deals & Rebate Questions
            </h2>

            <p className="mt-4 text-lg text-[#34465B]">
              Helpful answers to make the most of your savings.
            </p>
          </div>

          <div className="space-y-4">

            {rebateFaqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border border-[#CBD5E1] p-5"
                style={{ background: "#F1F5F9" }}
              >
                <summary className="cursor-pointer text-lg font-bold text-[#0B1D35]">
                  {faq.question}
                </summary>

                <p className="mt-4 text-base leading-relaxed text-[#34465B]">
                  {faq.answer}
                </p>
              </details>
            ))}

          </div>

          <div className="mt-10 text-center">

            <Link
              href="/faq"
              className="inline-block rounded-lg px-10 py-4 text-lg font-extrabold text-white hover:opacity-90"
              style={{ background: "#0B1D35" }}
            >
              VIEW ALL FAQs
            </Link>

          </div>
        </div>
      </section>

      {/* FINAL SHOPPING CALL TO ACTION */}

      <section
        className="px-5 py-12 text-center"
        style={{ background: "#CF1235", color: "#FFFFFF" }}
      >
        <div className="mx-auto max-w-5xl">

          <h2 className="text-3xl font-black text-white sm:text-4xl">
            Great Products. More Ways to Save.
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-white">
            Whether you're replacing worn tires or shopping for
            a dependable automotive battery, GA5 is here to help
            you find the right products for your vehicle.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              href="/shop/tires"
              className="rounded-lg bg-white px-10 py-4 text-lg font-black text-[#B91030] hover:bg-[#F1F5F9]"
            >
              SHOP TIRES
            </Link>

            <Link
              href="/shop/batteries#battery-request"
              className="rounded-lg px-10 py-4 text-lg font-black text-white hover:opacity-90"
              style={{ background: "#0B1D35" }}
            >
              SHOP BATTERIES
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}
