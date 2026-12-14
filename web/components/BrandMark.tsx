// Nivora brand mark — "the span". A single bridge arch resting on two piers over a
// shared baseline, with a keystone hub node at the apex. It deliberately echoes the
// sibling products' mark grammar (a common ground line + vertical members, same
// stroke-only Lucide language) so Nivora reads as "from the same hand" that draws the
// products — TopluYaşam draws buildings, Nivora draws the bridge between them.
// Uses currentColor (default green via inline style) so it adapts to light/dark.
export default function BrandMark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color: "var(--nv)" }}
    >
      {/* shared baseline / ground — the common ground the products stand on */}
      <path d="M4 24 H28" />
      {/* two piers */}
      <path d="M9 24 V16" />
      <path d="M23 24 V16" />
      {/* the span — one confident arch */}
      <path d="M6 16 Q16 6 26 16" />
      {/* deck line under the arch */}
      <path d="M9 16 H23" />
      {/* keystone hub node at the apex */}
      <circle cx="16" cy="10" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Compact "hub-and-spokes" variant — one center, radiating spokes = "one studio,
// many products". Used tiny (the card-footer "◇ Nivora" lockup, favicon size) where
// the arch loses legibility. Inherits currentColor (green by default).
export function NivoraHub({
  size = 14,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color: "var(--nv)" }}
    >
      {/* spokes */}
      <path d="M16 16 L16 5" />
      <path d="M16 16 L26 11" />
      <path d="M16 16 L23 26" />
      <path d="M16 16 L9 26" />
      <path d="M16 16 L6 11" />
      {/* satellite nodes */}
      <circle cx="16" cy="5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="26" cy="11" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="23" cy="26" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="9" cy="26" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="6" cy="11" r="1.5" fill="currentColor" stroke="none" />
      {/* center hub */}
      <circle cx="16" cy="16" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
