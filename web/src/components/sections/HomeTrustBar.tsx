import { homeTrustPoints } from "@/content/site";

export function HomeTrustBar() {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-5 sm:grid-cols-4 sm:gap-4 sm:px-6 sm:py-6 lg:px-8">
        {homeTrustPoints.map((point) => (
          <p
            key={point}
            className="text-center font-display text-[11px] font-bold uppercase tracking-[0.08em] text-white/90 sm:text-xs"
          >
            {point}
          </p>
        ))}
      </div>
    </section>
  );
}
