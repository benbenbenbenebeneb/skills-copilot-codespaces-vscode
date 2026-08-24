export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="af-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b9c8ff" />
          <stop offset="60%" stopColor="#6d8cff" />
          <stop offset="100%" stopColor="#2bc7b8" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.8 21.2 6v12L12 22.2 2.8 18V6z"
        fill="none"
        stroke="url(#af-logo)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="8.6" r="1.5" fill="url(#af-logo)" />
      <path
        d="M7.6 11.4h8.8M12 11.4v4.2m0 0-2.1 2.9m2.1-2.9 2.1 2.9"
        fill="none"
        stroke="url(#af-logo)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
