import type { PlaceholderTone } from "@/data/catalog";

type Props = {
  tone: PlaceholderTone;
  label?: string;
  ratio?: "4/3" | "3/2" | "16/9" | "1/1" | "5/4";
  className?: string;
  decorative?: boolean;
};

/**
 * Deterministic, brand-aligned SVG placeholder. Replace later by
 * swapping the rendered content here or dropping in a real `<Image />`
 * — every call site uses this component, so the swap is a one-file change.
 *
 * ponytail: single component covers every image slot. When real
 * photography arrives, add an `src` prop and branch to next/image.
 */
export function PlaceholderImage({
  tone,
  label,
  ratio = "4/3",
  className = "",
  decorative = false,
}: Props) {
  const ariaProps = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": label ?? toneToLabel(tone) } as const);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[inherit] bg-[var(--color-surface-2)] ${className}`}
      style={{ aspectRatio: ratio.replace("/", " / ") }}
      {...ariaProps}
    >
      <ToneArt tone={tone} />
      {label && !decorative ? (
        <span className="sr-only">{label}</span>
      ) : null}
    </div>
  );
}

function toneToLabel(t: PlaceholderTone): string {
  switch (t) {
    case "classroom": return "Classroom placeholder image";
    case "signage": return "Digital signage placeholder image";
    case "laboratory": return "Laboratory placeholder image";
    case "podium": return "Podium placeholder image";
    case "paging": return "Paging system placeholder image";
    case "board": return "Writing board placeholder image";
    case "hygiene": return "Campus hygiene placeholder image";
    case "projector": return "Projector placeholder image";
    case "panel": return "Interactive panel placeholder image";
  }
}

function ToneArt({ tone }: { tone: PlaceholderTone }) {
  const navy = "#203f80";
  const navyDeep = "#101b32";
  const amber = "#f9b943";
  const soft = "#eef2f7";
  const border = "#dde3ec";

  const common = {
    xmlns: "http://www.w3.org/2000/svg",
    preserveAspectRatio: "xMidYMid slice",
    viewBox: "0 0 400 300",
    className: "absolute inset-0 h-full w-full",
  } as const;

  switch (tone) {
    case "classroom":
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={soft} />
          <rect x="40" y="60" width="320" height="160" rx="6" fill="#fff" stroke={border} />
          <rect x="40" y="60" width="320" height="24" fill={navy} />
          <circle cx="55" cy="72" r="3" fill={amber} />
          <rect x="60" y="100" width="140" height="8" rx="2" fill={navyDeep} opacity="0.7" />
          <rect x="60" y="116" width="200" height="6" rx="2" fill={navyDeep} opacity="0.35" />
          <rect x="60" y="130" width="180" height="6" rx="2" fill={navyDeep} opacity="0.35" />
          <rect x="60" y="150" width="90" height="48" rx="4" fill={navy} opacity="0.12" />
          <rect x="160" y="150" width="90" height="48" rx="4" fill={navy} opacity="0.12" />
          <rect x="260" y="150" width="90" height="48" rx="4" fill={amber} opacity="0.25" />
          <rect x="130" y="230" width="140" height="10" rx="3" fill={navyDeep} opacity="0.4" />
          <rect x="170" y="240" width="60" height="30" fill={navyDeep} opacity="0.3" />
        </svg>
      );
    case "signage":
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={soft} />
          <rect x="30" y="50" width="340" height="180" rx="4" fill={navyDeep} />
          <rect x="40" y="60" width="320" height="160" fill={navy} opacity="0.9" />
          <rect x="60" y="80" width="160" height="12" rx="2" fill="#fff" />
          <rect x="60" y="100" width="120" height="8" rx="2" fill="#fff" opacity="0.7" />
          <rect x="60" y="150" width="60" height="60" rx="4" fill={amber} />
          <rect x="130" y="150" width="60" height="60" rx="4" fill="#fff" opacity="0.2" />
          <rect x="200" y="150" width="140" height="60" rx="4" fill="#fff" opacity="0.1" />
          <rect x="150" y="238" width="100" height="6" fill={navyDeep} />
        </svg>
      );
    case "panel":
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={soft} />
          <rect x="40" y="50" width="320" height="190" rx="8" fill={navyDeep} />
          <rect x="50" y="60" width="300" height="170" fill={navy} />
          <circle cx="110" cy="130" r="26" fill="#fff" opacity="0.15" />
          <circle cx="200" cy="150" r="40" fill="#fff" opacity="0.2" />
          <circle cx="290" cy="120" r="20" fill={amber} opacity="0.85" />
          <rect x="70" y="190" width="260" height="6" fill="#fff" opacity="0.5" />
          <rect x="70" y="202" width="180" height="6" fill="#fff" opacity="0.3" />
          <rect x="180" y="248" width="40" height="18" fill={navyDeep} />
        </svg>
      );
    case "board":
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={soft} />
          <rect x="30" y="40" width="340" height="200" rx="4" fill="#fff" stroke={border} />
          <path d="M60 180 Q120 120 200 150 T340 130" stroke={navy} strokeWidth="3" fill="none" />
          <circle cx="110" cy="150" r="4" fill={amber} />
          <circle cx="250" cy="145" r="4" fill={amber} />
          <rect x="60" y="80" width="110" height="10" rx="2" fill={navyDeep} opacity="0.6" />
          <rect x="60" y="96" width="70" height="6" rx="2" fill={navyDeep} opacity="0.3" />
          <rect x="30" y="240" width="340" height="8" fill={navy} />
        </svg>
      );
    case "paging":
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={soft} />
          <rect x="140" y="50" width="120" height="180" rx="10" fill="#fff" stroke={border} />
          <circle cx="200" cy="120" r="34" fill={navy} />
          <circle cx="200" cy="120" r="22" fill={navyDeep} />
          <circle cx="200" cy="120" r="8" fill={amber} />
          <rect x="160" y="170" width="80" height="6" rx="2" fill={navyDeep} opacity="0.6" />
          <rect x="170" y="184" width="60" height="4" rx="2" fill={navyDeep} opacity="0.3" />
          <path d="M80 100 Q110 130 80 160" stroke={navy} strokeWidth="2" fill="none" />
          <path d="M60 80 Q100 130 60 180" stroke={navy} strokeWidth="2" fill="none" opacity="0.5" />
          <path d="M320 100 Q290 130 320 160" stroke={navy} strokeWidth="2" fill="none" />
          <path d="M340 80 Q300 130 340 180" stroke={navy} strokeWidth="2" fill="none" opacity="0.5" />
        </svg>
      );
    case "laboratory":
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={soft} />
          <rect x="40" y="200" width="320" height="40" fill="#fff" stroke={border} />
          <path d="M120 130 L120 190 L150 190 L150 130 Z" fill="#fff" stroke={navy} strokeWidth="2" />
          <rect x="120" y="170" width="30" height="20" fill={amber} opacity="0.7" />
          <path d="M200 100 L190 190 L230 190 L220 100 Z" fill="#fff" stroke={navy} strokeWidth="2" />
          <rect x="193" y="160" width="34" height="30" fill={navy} opacity="0.3" />
          <circle cx="280" cy="150" r="30" fill="#fff" stroke={navy} strokeWidth="2" />
          <path d="M280 125 L280 150" stroke={navyDeep} strokeWidth="2" />
          <path d="M280 150 L298 162" stroke={amber} strokeWidth="3" />
          <rect x="40" y="240" width="320" height="4" fill={navy} />
        </svg>
      );
    case "podium":
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={soft} />
          <path d="M160 60 L240 60 L250 220 L150 220 Z" fill="#fff" stroke={border} />
          <rect x="170" y="80" width="60" height="36" rx="3" fill={navyDeep} />
          <rect x="178" y="88" width="44" height="20" fill={navy} />
          <rect x="190" y="130" width="20" height="8" rx="2" fill={amber} />
          <rect x="100" y="230" width="200" height="10" fill={navy} />
        </svg>
      );
    case "projector":
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={soft} />
          <rect x="140" y="80" width="120" height="60" rx="10" fill={navyDeep} />
          <circle cx="170" cy="110" r="14" fill={navy} />
          <circle cx="170" cy="110" r="8" fill={amber} />
          <path d="M260 100 L360 70 L360 150 L260 120 Z" fill={navy} opacity="0.3" />
          <rect x="300" y="60" width="60" height="100" fill="#fff" stroke={border} />
          <rect x="310" y="70" width="40" height="6" fill={navyDeep} opacity="0.6" />
          <rect x="310" y="82" width="40" height="6" fill={navyDeep} opacity="0.4" />
        </svg>
      );
    case "hygiene":
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={soft} />
          <rect x="80" y="60" width="100" height="200" rx="6" fill="#fff" stroke={border} />
          <rect x="90" y="80" width="80" height="60" fill={navy} />
          <circle cx="130" cy="110" r="10" fill={amber} />
          <rect x="100" y="160" width="60" height="10" rx="2" fill={navyDeep} opacity="0.4" />
          <rect x="100" y="180" width="60" height="30" rx="4" fill={navy} opacity="0.2" />
          <rect x="220" y="60" width="100" height="200" rx="6" fill="#fff" stroke={border} />
          <rect x="230" y="80" width="80" height="60" fill={navyDeep} />
          <path d="M250 110 Q270 90 290 110" stroke={amber} strokeWidth="3" fill="none" />
          <rect x="240" y="160" width="60" height="30" fill={navy} opacity="0.2" />
          <rect x="240" y="200" width="60" height="30" fill={navy} opacity="0.2" />
        </svg>
      );
  }
}
