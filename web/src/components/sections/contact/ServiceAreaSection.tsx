import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function ServiceAreaSection() {
  return (
    <Section className="py-10 sm:py-12">
      <div className="rounded-2xl bg-primary px-6 py-8 text-center text-white sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red-300">
          {contactCopy.responseTitle}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-xl font-bold leading-snug sm:text-2xl">
          {site.responseNote}
        </p>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
          {contactCopy.citiesTitle}
        </h2>
        <p className="mt-2 text-base text-muted">{contactCopy.citiesIntro}</p>

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {site.serviceAreaCities.map((city) => (
            <li
              key={city}
              className="flex items-center gap-2 rounded-lg border border-primary/10 bg-white px-3 py-3 text-sm font-medium text-primary"
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white"
                aria-hidden
              >
                ✓
              </span>
              {city}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
