type Props = { variant?: "dark" | "light"; className?: string };

/**
 * KAPSSN wordmark placeholder. Replace with the approved logo asset when
 * provided; every reference is through this component.
 */
export function Logo({ variant = "dark", className = "" }: Props) {
  const ink = variant === "light" ? "#ffffff" : "#101b32";
  const accent = "#f9b943";
  return (
    <span
      className={`inline-flex items-center gap-2 font-[family-name:var(--font-heading)] font-bold tracking-tight ${className}`}
      aria-label="KAPSSN"
    >
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="6" fill="#203f80" />
        <path d="M9 9 L9 23 L12 23 L12 17 L18 23 L22 23 L15 16 L22 9 L18 9 L12 15 L12 9 Z" fill="#ffffff" />
        <circle cx="25" cy="25" r="3" fill={accent} />
      </svg>
      <span style={{ color: ink, fontSize: "1.125rem", letterSpacing: "0.02em" }}>
        KAPSSN
      </span>
    </span>
  );
}
