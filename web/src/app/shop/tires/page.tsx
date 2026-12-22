import Link from "next/link";
import { OrderRequestForm } from "@/components/sections/shop/OrderRequestForm";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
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

const tireTypes = [
  {
    name: "All-Season Tires",
    description:
      "A versatile choice for everyday driving, offering balanced comfort, traction and performance in a variety of weather conditions.",
    benefit: "Best for everyday commuting",
  },
  {
    name: "Performance Tires",
    description:
      "Designed for responsive steering, confident handling and enhanced grip for drivers who want a more engaging driving experience.",
    benefit: "Best for handling and responsiveness",
  },
  {
    name: "Truck & All-Terrain Tires",
    description:
      "Explore durable tire options for pickup trucks, SUVs and drivers who travel on both paved and unpaved roads.",
    benefit: "Best for trucks and versatile driving",
  },
  {
    name: "Winter Tires",
    description:
      "Specially designed tread patterns and rubber compounds help improve traction in cold temperatures, snow and winter conditions.",
    benefit: "Best for cold-weather driving",
  },
];

const tireFaqs = [
  {
    question: "How do I find the correct tire size?",
    answer:
      "Search using your vehicle year, make and model, or enter your tire size directly. You can also find your recommended tire size on the driver's door placard or in your owner's manual.",
  },
  {
    question: "Can I order tires online without installation?",
    answer:
      "Yes. You can shop for tires online and have them shipped to your preferred eligible delivery address without purchasing mobile installation.",
  },
  {
    question: "Do you offer free tire shipping?",
    answer:
      "Free nationwide shipping is available on eligible tire orders. Confirm shipping eligibility and any applicable charges before completing your purchase.",
  },
  {
    question: "Can you install my new tires at my home?",
    answer:
      "Mobile tire installation is available in select Metro Detroit service areas. Check your installation availability before scheduling.",
  },
  {
    question: "Can I purchase just one or two tires?",
    answer:
      "You can shop available tire quantities through our online tire search. Always follow your vehicle manufacturer's recommendations regarding tire replacement and matching.",
  },
  {
    question: "How do manufacturer rebates work?",
    answer:
      "Participating manufacturers may offer rebates on qualifying tire purchases. Review each offer's purchase dates, eligible products, submission instructions and deadlines.",
  },
];

export default async function ShopTiresPage({
  searchParams,
}: ShopTiresPageProps) {
  const params = await searchParams;
  const brand = findStockedBrand(params.brand);

  return (
    <main style={{ background: "#FFFFFF", color: "#0B1D35" }}>

      {/* LARGE NAVY HERO */}

      <section
        className="w-full"
        style={{ background: "#0B1D35", color: "#FFFFFF" }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:px-10 lg:py-20">

          <div>
            <p className="text-sm font-black uppercase tracking-widest text-[#FF6478]">
              SHOP TIRES ONLINE
            </p>

            <h1 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              {brand
                ? `Shop ${brand.name} Tires`
                : "Find the Right Tires at the Right Price."}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#DCE5F0]">
              Shop quality tires for your car, truck or SUV.
              Compare available brands, explore competitive prices,
              and order online from the comfort of your home.
            </p>

            <p className="mt-4 text-lg font-bold text-white">
              Nationwide delivery. Convenient mobile installation.
              More ways to save.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#tire-search"
                className="rounded-lg px-8 py-4 text-lg font-extrabold text-white hover:opacity-90"
                style={{ background: "#CF1235" }}
              >
                SHOP TIRES NOW
              </Link>

              <Link
                href="/deals"
                className="rounded-lg border-2 border-white px-8 py-4 text-lg font-extrabold text-white hover:bg-white/10"
              >
                VIEW TIRE DEALS
              </Link>
            </div>
          </div>

          <img
            src="/images/Performance%20Tire%20Showcase.png"
            alt="Premium automotive tires"
            className="w-full rounded-2xl object-cover shadow-xl"
            fetchPriority="high"
          />

        </div>
      </section>

      {/* RED FREE SHIPPING BANNER */}

      <section
        className="w-full px-5 py-7 text-center"
        style={{ background: "#CF1235", color: "#FFFFFF" }}
      >
        <h2 className="text-2xl font-black uppercase text-white sm:text-3xl">
          FREE NATIONWIDE TIRE SHIPPING
        </h2>

        <p className="mt-2 text-base font-medium text-white sm:text-lg">
          Order online and have eligible tire orders delivered
          straight to your door.
        </p>
      </section>

      {/* TIRE SEARCH */}

      <section
        className="w-full min-w-0 px-0 py-14"
        style={{ background: "#E3EAF2", color: "#0B1D35" }}
      >
        <div className="w-full min-w-0 max-w-none">

          <div className="mb-10 px-5 text-center">
            <p className="text-sm font-black uppercase tracking-widest text-[#B91030]">
              FIND YOUR PERFECT FIT
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#0B1D35] sm:text-5xl">
              {brand
                ? `Find ${brand.name} Tires`
                : "Search Tires by Vehicle or Size"}
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-[#34465B]">
              Finding your next set of tires should be simple.
              Search available inventory, compare your options,
              and choose tires that fit your vehicle and budget.
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-10">

            <div className="mx-auto w-full max-w-4xl px-5">
              <img
                src="/images/Glossy%20Trio%20of%20Performance%20Tires.png"
                alt="Selection of quality automotive tires"
                className="w-full max-h-[240px] rounded-2xl object-cover"
              />

              <h3 className="mt-6 text-2xl font-black text-[#0B1D35]">
                Two Easy Ways to Shop
              </h3>

              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#34465B]">

                <p>
                  <strong className="text-[#0B1D35]">
                    Shop by Vehicle:
                  </strong>{" "}
                  Enter your vehicle year, make, model and
                  available options to find compatible tires.
                </p>

                <p>
                  <strong className="text-[#0B1D35]">
                    Shop by Tire Size:
                  </strong>{" "}
                  Already know your tire size? Enter it directly
                  to explore available products and prices.
                </p>

                <p>
                  <strong className="text-[#0B1D35]">
                    Compare and Save:
                  </strong>{" "}
                  Review available brands, pricing and product
                  information before adding tires to your cart.
                </p>

              </div>
            </div>

            {/* EXISTING TIREWEB WIDGET */}

            <div className="order-first w-full min-w-0 max-w-none bg-white">
              <TireSearchWidget
                brandId={brand?.tireWebId}
                brandName={brand?.name}
              />

              <p className="mx-auto mt-5 max-w-lg text-center text-sm leading-relaxed text-[#34465B]">
                Found the tires you need? Add them to your cart
                and continue to checkout using the shopping cart.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SHOPPING BENEFITS */}

      <section
        className="px-5 py-10"
        style={{ background: "#0B1D35", color: "#FFFFFF" }}
      >
        <div className="mx-auto grid max-w-7xl gap-8 text-center sm:grid-cols-3">

          <div>
            <p className="text-xl font-black text-white">
              Competitive Tire Prices
            </p>
            <p className="mt-2 text-base text-[#DCE5F0]">
              Explore tire options for different driving needs
              and budgets.
            </p>
          </div>

          <div>
            <p className="text-xl font-black text-white">
              Manufacturer Rebates
            </p>
            <p className="mt-2 text-base text-[#DCE5F0]">
              Discover additional savings on qualifying purchases.
            </p>
          </div>

          <div>
            <p className="text-xl font-black text-white">
              Convenient Shopping
            </p>
            <p className="mt-2 text-base text-[#DCE5F0]">
              Shop online and choose the delivery or installation
              option that works for you.
            </p>
          </div>

        </div>
      </section>

      {/* TIRE BUYING GUIDE */}

      <section
        className="px-5 py-16 lg:px-10"
        style={{ background: "#FFFFFF", color: "#0B1D35" }}
      >
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-widest text-[#B91030]">
              YOUR TIRE BUYING GUIDE
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              Tires for Every Driving Need
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-[#34465B]">
              Not all tires are designed for the same purpose.
              Understanding your driving habits can help you
              choose the right tires.
            </p>
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">

            <img
              src="/images/Tire%20Store%20Laptop%20with%20Magnifying%20Glass.png"
              alt="Shopping and comparing tires online"
              className="w-full rounded-2xl object-cover"
              loading="lazy"
            />

            <div className="grid gap-5 sm:grid-cols-2">

              {tireTypes.map((type) => (
                <div
                  key={type.name}
                  className="rounded-xl border-l-4 p-5"
                  style={{
                    background: "#E3EAF2",
                    borderColor: "#CF1235",
                  }}
                >
                  <h3 className="text-xl font-black text-[#0B1D35]">
                    {type.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#34465B]">
                    {type.description}
                  </p>

                  <p className="mt-4 text-sm font-bold text-[#B91030]">
                    {type.benefit}
                  </p>
                </div>
              ))}

            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="#tire-search"
              className="inline-block rounded-lg px-10 py-4 text-lg font-extrabold text-white hover:opacity-90"
              style={{ background: "#CF1235" }}
            >
              FIND TIRES FOR YOUR VEHICLE
            </Link>
          </div>

        </div>
      </section>

      {/* DELIVERY AND INSTALLATION */}

      <section
        className="w-full px-5 py-16 lg:px-10"
        style={{ background: "#0B1D35", color: "#FFFFFF" }}
      >
        <div className="mx-auto max-w-7xl">

          <h2 className="text-center text-4xl font-black text-white sm:text-5xl">
            Your Tires. Your Choice.
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-center text-lg leading-relaxed text-[#DCE5F0]">
            Choose convenient nationwide delivery or let our mobile
            installation service come to you in select areas.
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-2">

            <div className="flex flex-col overflow-hidden rounded-2xl bg-white text-[#0B1D35]">

              <img
                src="/images/Nationwide%20Tire%20Delivery%20at%20Your%20Door.png"
                alt="Tires delivered directly to a customer's home"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />

              <div className="flex flex-1 flex-col p-7">

                <h3 className="text-3xl font-black">
                  Nationwide Tire Delivery
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#34465B]">
                  Purchase your tires online and have them delivered
                  to your preferred eligible address. Shop from
                  anywhere without visiting a traditional tire store.
                </p>

                <ul className="mb-7 mt-5 space-y-3 text-base font-semibold">
                  <li>✓ Free shipping on eligible tire orders</li>
                  <li>✓ Convenient online ordering</li>
                  <li>✓ No mobile installation purchase required</li>
                </ul>

                <Link
                  href="#tire-search"
                  className="mt-auto block rounded-lg px-6 py-4 text-center text-lg font-extrabold text-white hover:opacity-90"
                  style={{ background: "#CF1235" }}
                >
                  SHOP TIRES NOW
                </Link>

              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-2xl bg-white text-[#0B1D35]">

              <img
                src="/images/Mobile%20Tire%20Service%20in%20Action.png"
                alt="GA5 mobile tire installation technician"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />

              <div className="flex flex-1 flex-col p-7">

                <h3 className="text-3xl font-black">
                  Mobile Tire Installation
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#34465B]">
                  Skip the traditional tire shop waiting room.
                  Schedule convenient mobile tire installation
                  at your home or workplace in eligible areas.
                </p>

                <ul className="mb-7 mt-5 space-y-3 text-base font-semibold">
                  <li>✓ Convenient on-site installation</li>
                  <li>✓ Available in select Metro Detroit areas</li>
                  <li>✓ Check availability before scheduling</li>
                </ul>

                <Link
                  href="/availability"
                  className="mt-auto block rounded-lg px-6 py-4 text-center text-lg font-extrabold text-white hover:opacity-90"
                  style={{ background: "#CF1235" }}
                >
                  CHECK YOUR AREA
                </Link>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* DEALS AND REBATES */}

      <section
        className="px-5 py-14 lg:px-10"
        style={{ background: "#CF1235", color: "#FFFFFF" }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">

          <div>
            <p className="text-sm font-black uppercase tracking-widest text-white">
              MORE WAYS TO SAVE
            </p>

            <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">
              More Miles. More Savings.
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-white">
              Don't miss available manufacturer rebates,
              seasonal promotions and special tire offers.
              Explore current savings before purchasing
              your next set of tires.
            </p>

            <p className="mt-4 text-sm text-white">
              Eligibility, qualifying products and expiration
              dates vary by offer.
            </p>

            <Link
              href="/deals"
              className="mt-7 inline-block rounded-lg bg-white px-10 py-4 text-lg font-black text-[#B91030] hover:bg-[#F1F5F9]"
            >
              VIEW DEALS & REBATES
            </Link>
          </div>

          <img
            src="/images/Glossy%20Trio%20of%20Performance%20Tires.png"
            alt="Shop available tire deals and manufacturer rebates"
            className="w-full rounded-2xl object-cover"
            loading="lazy"
          />

        </div>
      </section>

      {/* SPECIALTY TIRE REQUEST */}

      <section
        id="tire-request"
        className="scroll-mt-48 px-5 py-16 lg:px-10"
        style={{ background: "#E3EAF2", color: "#0B1D35" }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

          <div>
            <p className="text-sm font-black uppercase tracking-widest text-[#B91030]">
              NEED A LITTLE HELP?
            </p>

            <h2 className="mt-3 text-4xl font-black sm:text-5xl">
              Can't Find the Tires You Need?
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-[#34465B]">
              Looking for a specific brand, hard-to-find tire size,
              specialty tire or something that isn't showing
              in our online search?
            </p>

            <p className="mt-4 text-lg leading-relaxed text-[#34465B]">
              Send us your tire request and our team will help
              you explore available options, pricing and delivery.
            </p>

            <img
              src="/images/Tire%20Store%20Laptop%20with%20Magnifying%20Glass.png"
              alt="Help finding the right tires online"
              className="mt-7 w-full rounded-2xl object-cover"
              loading="lazy"
            />

          </div>

          <div className="min-w-0 rounded-2xl bg-white p-5 shadow-lg sm:p-8">
            <OrderRequestForm kind="tire" />
          </div>

        </div>
      </section>

      {/* TIRE SHOPPING FAQ */}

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
              Tire Shopping Questions
            </h2>

            <p className="mt-4 text-lg text-[#34465B]">
              Helpful answers before you place your order.
            </p>
          </div>

          <div className="space-y-4">

            {tireFaqs.map((faq) => (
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

    </main>
  );
}
