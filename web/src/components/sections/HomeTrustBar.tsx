import { homeTrustPoints } from "@/content/site";

export function HomeTrustBar() {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-4 sm:px-6 lg:px-8">
        {homeTrustPoints.map((point) => (
          <p
            key={point}
            className="text-center text-xs font-semibold uppercase tracking-wide text-white/90 sm:text-sm"
          >
            {point}
          </p>
        ))}
      </div>
    </section>
  );
}
