import Image from "next/image";
import { site } from "@/content/site";

export function ContactHero() {
  return (
    <section
      style={{
        backgroundColor: "#0B1F3A",
        color: "#FFFFFF",
      }}
      className="relative overflow-hidden border-b-4 border-accent px-5 py-10 sm:px-8 sm:py-14"
    >

      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">

        {/* CONTACT HERO CONTENT */}

        <div>

          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/80 sm:text-sm">
            GA5 Customer Support
          </p>

          <div className="mt-4 h-1 w-16 rounded-full bg-accent" />

          <h1 className="mt-5 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Contact GA5 Tire & Battery
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            Whether you're shopping for tires or batteries,
            checking an existing order or arranging mobile
            installation, our customer support team is
            here to help.
          </p>

          {/* CONTACT BUTTONS */}

          <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">

            <a
              href={site.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-extrabold uppercase text-white transition hover:brightness-90"
            >
              Call {site.phone}
            </a>

            <a
              href="#contact-message-form"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white px-6 py-3 text-sm font-extrabold uppercase text-white transition hover:bg-white hover:text-primary"
            >
              Send a Message
            </a>

          </div>

          <div className="mt-5 flex items-center gap-2 text-sm text-white/90">

            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent"
            />

            <span>
              Customer Support: 8 AM – 8 PM, Seven Days a Week
            </span>

          </div>

        </div>

        {/* CONTACT PHOTOGRAPH */}

        <div className="relative">

          <div
            className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-accent"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-xl">

            <Image
              src="/images/contact-hero.png.png"
              alt="Customer speaking on the phone while shopping for tires online"
              width={1672}
              height={941}
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="h-auto w-full object-cover"
            />

          </div>

        </div>

      </div>

    </section>
  );
}
