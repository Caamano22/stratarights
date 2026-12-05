/**
 * stratarights.ca logo — three towers (a building mark).
 * Deep teal towers, warm brass third tower, stone windows. Used in the
 * header and as app/icon.svg (same artwork, different file).
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 34 34"
      className={className}
      role="img"
      aria-label="stratarights.ca logo"
    >
      <rect x="2" y="10" width="10" height="22" fill="#0e4a57" />
      <rect x="13" y="4" width="10" height="28" fill="#0e4a57" />
      <rect x="24" y="14" width="8" height="18" fill="#b7791f" />
      <rect x="16" y="8" width="4" height="4" fill="#f6f3ec" />
      <rect x="16" y="15" width="4" height="4" fill="#f6f3ec" />
      <rect x="16" y="22" width="4" height="4" fill="#f6f3ec" />
      <rect x="5" y="14" width="4" height="4" fill="#f6f3ec" />
      <rect x="5" y="21" width="4" height="4" fill="#f6f3ec" />
      <rect x="26" y="18" width="4" height="4" fill="#f6f3ec" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <span className="font-display text-[22px] font-bold leading-none tracking-tight text-teal">
        strata<span className="text-accent">rights</span>
        <span className="text-muted">.ca</span>
      </span>
    </span>
  );
}
