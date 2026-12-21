/** O emaranhado que vira linha reta: o problema, resolvido. */
export function Untangle({ className }: { className: string }) {
  return (
    <span aria-hidden className={`hero-faixa overflow-hidden rounded-full bg-lime ${className}`}>
      <svg viewBox="0 0 300 100" preserveAspectRatio="xMidYMid meet" className="size-full">
        <path
          className="hero-traco"
          pathLength={1}
          d="M34 58C30 24 84 14 92 46S52 88 48 56 108 18 118 50 76 90 74 62 122 22 136 46 118 84 106 68 140 50 168 50H262"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="262" cy="50" r="10" fill="var(--color-ink)" />
      </svg>
    </span>
  );
}

/** O H da marca, que cresce do chão. */
export function BrandH({ className }: { className: string }) {
  return (
    <span aria-hidden className={`overflow-hidden rounded-full bg-lime ${className}`}>
      <svg viewBox="0 0 100 100" className="size-full fill-ink">
        <rect className="hero-haste" x="29" y="22" width="15" height="56" />
        <rect className="hero-haste" x="56" y="22" width="15" height="56" />
        <rect x="42" y="43" width="16" height="13" />
      </svg>
    </span>
  );
}
