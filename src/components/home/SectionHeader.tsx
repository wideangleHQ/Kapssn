import type { ReactNode } from "react";

type Props = {
  id: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
  /** Drop the top hairline and the section number. */
  bare?: boolean;
};

/** Editorial section opener: hairline, numbered label left, heading right. */
export function SectionHeader({ id, label, title, lede, action, tone = "light", bare }: Props) {
  const dark = tone === "dark";
  return (
    <header
      className={`grid gap-4 lg:grid-cols-12 lg:gap-8 mb-10 lg:mb-14 ${
        bare ? "" : `border-t pt-6 ${dark ? "border-white/15" : "border-[var(--color-border)]"}`
      }`}
    >
      <p className={`section-index lg:col-span-3 ${dark ? "!text-white/60" : ""}`}>
        {label}
      </p>
      <div className="lg:col-span-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="max-w-[46rem]">
          <h2
            id={id}
            className={`font-[family-name:var(--font-heading)] font-bold text-[length:var(--h2)] leading-[1.08] tracking-[-0.02em] ${
              dark ? "!text-white" : "text-[var(--color-deep)]"
            }`}
          >
            {title}
          </h2>
          {lede ? (
            <p
              className={`mt-4 text-[length:var(--text-lg)] leading-[1.6] max-w-[38rem] ${
                dark ? "text-white/70" : "text-[var(--color-muted)]"
              }`}
            >
              {lede}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </header>
  );
}
