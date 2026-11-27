// Small inline SVG glyphs used across the site. `aria-hidden` by default.

export function ArrowUpRight({ size = 16, strokeWidth = 2.2, className }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight({ size = 18, strokeWidth = 2.2, className }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function Lock({ size = 11, strokeWidth = 2.4, className }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function RandomstackLogo({ size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" style={{ flex: "none" }}>
      <rect width="20" height="20" rx="5" fill="#F2EFE8" />
      <rect x="4" y="5" width="12" height="3" rx="1" fill="#7F8CFF" />
      <rect x="4" y="8.5" width="12" height="3" rx="1" fill="#F2A33A" />
      <rect x="4" y="12" width="12" height="3" rx="1" fill="#2FC487" />
    </svg>
  );
}
