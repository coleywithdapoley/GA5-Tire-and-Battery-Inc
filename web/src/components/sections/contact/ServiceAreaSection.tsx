import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";

export function ServiceAreaSection() {
  return (
    <Section className="py-8 sm:py-12">
      <div className="rounded-xl border border-primary/10 bg-white px-4 py-5 text-center shadow-sm sm:px-10 sm:py-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
          {contactCopy.responseTitle}
        </p>
        <p className="mx-auto mt-2 max-w-xl font-display text-lg font-extrabold uppercase leading-snug text-primary sm:mt-3 sm:text-2xl">
          {site.responseNote}
        </p>
      </div>

      <div className="mt-8 sm:mt-10">
        <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
          {contactCopy.citiesTitle}
        </h2>
        <p className="mt-1.5 text-sm text-muted sm:text-base">
          {contactCopy.citiesIntro}
        </p>

        <ul className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3 sm:grid-cols-3">
          {site.serviceAreaCities.map((city) => (
            <li
              key={city}
              className="flex items-center gap-2 rounded-lg border border-primary/10 bg-white px-2.5 py-2.5 text-xs font-semibold text-primary shadow-sm sm:px-3 sm:py-3 sm:text-sm"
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
        <p className="mt-4 text-sm text-muted sm:mt-5">{site.serviceAreaNote}</p>
      </div>
    </Section>
  );
}
