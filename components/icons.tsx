/**
 * Small professional line icons (24×24, stroke-based, currentColor).
 * Restrained, single-colour — no emoji, no decoration for its own sake.
 * Paths follow the Feather-icons style.
 */

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** A fine — a notice document. */
export function IconFine({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="9" y1="13" x2="15" y2="13" />
      <line x1="9" y1="17" x2="15" y2="17" />
    </svg>
  );
}

/** Pets — a paw print. */
export function IconPets({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <circle cx="7.5" cy="8.5" r="1.6" />
      <circle cx="12" cy="6.5" r="1.6" />
      <circle cx="16.5" cy="8.5" r="1.6" />
      <path d="M12 11.5c-2.8 0-5.5 2.2-5.5 4.5 0 1.5 1.1 2.5 2.6 2.5 1 0 1.7-.5 2.9-.5s1.9.5 2.9.5c1.5 0 2.6-1 2.6-2.5 0-2.3-2.7-4.5-5.5-4.5z" />
    </svg>
  );
}

/** Noise — a speaker. */
export function IconNoise({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

/** Parking — a P in a square. */
export function IconParking({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
    </svg>
  );
}

/** Renting out — a key. */
export function IconRentals({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    </svg>
  );
}

/** Renovations — a wrench. */
export function IconRenovations({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

/** EV charger — a bolt. */
export function IconEv({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

/** Short-term rentals — a calendar. */
export function IconShortTerm({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

/** Insurance — a shield. */
export function IconShield({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 11.5 11 13.5 15 9.5" />
    </svg>
  );
}

/** Records — a folder. */
export function IconRecords({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function IconCalculator({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="11" x2="8" y2="11.01" />
      <line x1="12" y1="11" x2="12" y2="11.01" />
      <line x1="16" y1="11" x2="16" y2="11.01" />
      <line x1="8" y1="15" x2="8" y2="15.01" />
      <line x1="12" y1="15" x2="12" y2="15.01" />
      <line x1="16" y1="15" x2="16" y2="15.01" />
    </svg>
  );
}

export function IconLetter({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

export function IconChecklist({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

export function IconArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function IconCheck({ className = "" }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export type SituationIconName =
  | "fines"
  | "pets"
  | "noise"
  | "parking"
  | "rentals"
  | "renovations"
  | "ev"
  | "shortterm"
  | "insurance"
  | "records";

export function SituationIcon({
  name,
  className = "",
}: {
  name: SituationIconName;
  className?: string;
}) {
  switch (name) {
    case "fines":
      return <IconFine className={className} />;
    case "pets":
      return <IconPets className={className} />;
    case "noise":
      return <IconNoise className={className} />;
    case "parking":
      return <IconParking className={className} />;
    case "rentals":
      return <IconRentals className={className} />;
    case "renovations":
      return <IconRenovations className={className} />;
    case "ev":
      return <IconEv className={className} />;
    case "shortterm":
      return <IconShortTerm className={className} />;
    case "insurance":
      return <IconShield className={className} />;
    case "records":
      return <IconRecords className={className} />;
  }
}
