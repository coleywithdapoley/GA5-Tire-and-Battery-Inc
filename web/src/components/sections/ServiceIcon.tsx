type ServiceIconProps = {
  icon: string;
  className?: string;
};

const paths: Record<string, React.ReactNode> = {
  tire: (
    <>
      <circle cx="12" cy="12" r="9" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="3.5" strokeWidth="1.75" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  sales: (
    <>
      <circle cx="12" cy="12" r="9" strokeWidth="1.75" />
      <path d="M12 8v8M8 12h8" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  battery: (
    <>
      <rect x="4" y="7" width="14" height="11" rx="2" strokeWidth="1.75" />
      <path d="M8 7V5h6v2M18 11h2v3h-2" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M9 12.5h4" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  jump: (
    <>
      <path
        d="M13 2L6 13h5l-1 9 8-12h-5l0-8z"
        strokeWidth="1.75"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </>
  ),
  fuel: (
    <>
      <path
        d="M5 21V6a2 2 0 012-2h6a2 2 0 012 2v15M5 21h10M9 8h2"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M15 10h1.5a2 2 0 012 2v4a1.5 1.5 0 003 0V9.5L18 7"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  lockout: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" strokeWidth="1.75" />
      <path
        d="M8 11V8a4 4 0 018 0v3"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="12" cy="16" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  mount: (
    <>
      <circle cx="12" cy="12" r="8" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="2.5" strokeWidth="1.75" />
      <path d="M12 4v3M12 17v3M4 12h3M17 12h3" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  rotation: (
    <path
      d="M12 5v4l3 3M12 19v-4l-3-3M5 12h4l3-3M19 12h-4l-3 3"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  ),
  balance: (
    <path
      d="M12 3v18M8 7h8M7 12h10M8 17h8"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  ),
  repair: (
    <path
      d="M14 6l4 4-6 6H8v-4l6-6z"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
  ),
  test: (
    <path
      d="M9 12l2 2 4-5M12 3v3M5 6l2 2M19 6l-2 2"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  preventive: (
    <path
      d="M12 4v4M6 8l3 3M18 8l-3 3M4 14h16M8 18h8"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  ),
};

export function ServiceIcon({ icon, className }: ServiceIconProps) {
  return (
    <span
      className={
        className ??
        "flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white"
      }
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        aria-hidden
      >
        {paths[icon] ?? paths.tire}
      </svg>
    </span>
  );
}
