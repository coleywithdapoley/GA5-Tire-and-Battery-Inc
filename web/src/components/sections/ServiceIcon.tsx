type ServiceIconProps = {
  icon: string;
};

export function ServiceIcon({ icon }: ServiceIconProps) {
  const paths: Record<string, React.ReactNode> = {
    tire: <circle cx="12" cy="12" r="9" strokeWidth="2" />,
    sales: (
      <>
        <circle cx="12" cy="12" r="9" strokeWidth="2" />
        <path d="M12 8v8M8 12h8" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    battery: (
      <>
        <rect x="5" y="7" width="14" height="10" rx="2" strokeWidth="2" />
        <path d="M9 7V5h6v2" strokeWidth="2" />
      </>
    ),
    rotation: (
      <path
        d="M12 5v4l3 3M12 19v-4l-3-3M5 12h4l3-3M19 12h-4l-3 3"
        strokeWidth="2"
        strokeLinecap="round"
      />
    ),
    balance: (
      <path
        d="M12 3v18M8 7h8M7 12h10M8 17h8"
        strokeWidth="2"
        strokeLinecap="round"
      />
    ),
    repair: (
      <path
        d="M14 6l4 4-6 6H8v-4l6-6z"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    ),
    test: (
      <path
        d="M9 12l2 2 4-5M12 3v3M5 6l2 2M19 6l-2 2"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    preventive: (
      <path
        d="M12 4v4M6 8l3 3M18 8l-3 3M4 14h16M8 18h8"
        strokeWidth="2"
        strokeLinecap="round"
      />
    ),
  };

  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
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
