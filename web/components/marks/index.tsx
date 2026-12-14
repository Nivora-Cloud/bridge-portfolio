import type { JSX } from "react";
// Per-product brand marks for the Nivora portfolio grid + constellation.
//
// All are stroke-only 32×32 in the same Lucide grammar as the sibling repos'
// BrandMark.tsx, drawn in currentColor so the consumer tints them with the
// product's accent (var(--pa) in cards, per-node color in the constellation).
// TopluYaşam / CampFlow / FişAkış reuse their existing sibling silhouettes;
// Moola (event) and GCN Vision get fresh on-theme marks (their sibling marks are
// either off-theme or a raster logo).
import type { ProjectSlug } from "@/lib/projects";

type MarkProps = { size?: number; className?: string };

function Svg({ size = 26, className, children }: MarkProps & { children: React.ReactNode }) {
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
    >
      {children}
    </svg>
  );
}

// TopluYaşam — two stepped apartment blocks sharing a ground line + party wall.
function TopluyasamMark(p: MarkProps) {
  return (
    <Svg {...p}>
      <path d="M4 28 H28" />
      <path d="M6 28 V8 H14 V13 H25 V28" />
      <path d="M14 13 V28" />
      <path d="M9 16 H12" />
      <path d="M9 21 H12" />
      <path d="M18 19 H21" />
      <path d="M18 24 H21" />
    </Svg>
  );
}

// CampFlow — a caravan over flow waves (check-in / on-site stay).
function CampFlowMark(p: MarkProps) {
  return (
    <Svg {...p}>
      <path d="M4 26 q3 -2.5 6 0 t6 0 t6 0 t6 0" />
      <path d="M5 20 V13 a2 2 0 0 1 2 -2 H22 a4 4 0 0 1 4 4 V20 Z" />
      <path d="M26 15 H30" />
      <path d="M9 14 H16" />
      <path d="M9 17 H16" />
      <circle cx="11" cy="20" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

// Moola Event — a calendar with a celebration spark (event booking + RSVP).
function MoolaMark(p: MarkProps) {
  return (
    <Svg {...p}>
      <rect x="5" y="7" width="22" height="20" rx="2.5" />
      <path d="M5 12 H27" />
      <path d="M11 4 V8" />
      <path d="M21 4 V8" />
      <path d="M16 15 l1.1 3 l3 1.1 l-3 1.1 l-1.1 3 l-1.1 -3 l-3 -1.1 l3 -1.1 Z" />
    </Svg>
  );
}

// FişAkış — a receipt with a torn bottom edge + line items (receipt → data).
function FisMasrafMark(p: MarkProps) {
  return (
    <Svg {...p}>
      <path d="M8 4 H24 V25 l-2 -1.6 l-2 1.6 l-2 -1.6 l-2 1.6 l-2 -1.6 l-2 1.6 l-2 -1.6 V4 Z" />
      <path d="M12 9 H20" />
      <path d="M12 13 H20" />
      <path d="M12 17 H17" />
    </Svg>
  );
}

// GCN Vision — a tower crane (construction / progress-payment management).
function GcnVisionMark(p: MarkProps) {
  return (
    <Svg {...p}>
      <path d="M8 28 H16" />
      <path d="M12 28 V7" />
      <path d="M5 7 H27" />
      <path d="M12 7 L7.5 11.5" />
      <path d="M12 7 L16.5 11.5" />
      <path d="M22 7 V11" />
      <path d="M20 11 H24 V13.5 H20 Z" />
    </Svg>
  );
}

// Mülka — a house silhouette with a marker dot (real-estate portfolio/listings).
function MulkaMark(p: MarkProps) {
  return (
    <Svg {...p}>
      <path d="M4 15 L16 5 L28 15" />
      <path d="M7 13 V27 H25 V13" />
      <path d="M13 27 V19 H19 V27" />
      <circle cx="16" cy="14.5" r="1.3" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export const MARKS: Record<ProjectSlug, (p: MarkProps) => JSX.Element> = {
  topluyasam: TopluyasamMark,
  camflow: CampFlowMark,
  moola: MoolaMark,
  fismasraf: FisMasrafMark,
  gcnvision: GcnVisionMark,
  mulka: MulkaMark,
};
