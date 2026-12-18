import { homeTrustPoints } from "@/content/site";

const icons = [
  <svg key="truck" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M1 7h11v8H1zM12 10h5l3 3v2h-8z" />
    <circle cx="6" cy="18" r="2" />
    <circle cx="18" cy="18" r="2" />
  </svg>,
  <svg key="wrench" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M14.7 6.3a4 4 0 0 0-5.6 5.6L3 18l3 3 6.1-6.1a4 4 0 0 0 5.6-5.6l-2.5 2.5-2-2z" />
  </svg>,
  <svg key="battery" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="3" y="7" width="16" height="10" rx="2" />
    <path d="M19 10h2v4h-2M7 12h2M12 10v4" />
  </svg>,
  <svg key="tag" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M20 13.5 12.5 21a2 2 0 0 1-2.8 0L3 14.3V4h10.3z" />
    <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
  </svg>,
  <svg key="shield" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />
    <path d="m9 12 2 2 4-4" />
  </svg>,
];

export function HomeTrustBar() {
  return (
    <div className="grid grid-cols-2 gap-3 border-b border-primary/10 bg-surface-muted px-4 py-3 sm:grid-cols-3 lg:grid-cols-5">
      {homeTrustPoints.map((point, index) => (
        <div key={point.title} className="flex items-center gap-2">
          <span className="shrink-0 text-accent">{icons[index]}</span>
          <span>
            <span className="block text-[11px] font-bold leading-tight text-primary">{point.title}</span>
            <span className="block text-[10px] font-semibold leading-tight text-muted">{point.detail}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
