"use client";

import { useEnquiry } from "@/lib/enquiry-store";
import { Clipboard } from "./icons";

type Props = { className?: string; variant?: "pill" | "icon" };

export function EnquiryIndicator({ className = "", variant = "pill" }: Props) {
  const { count, ready } = useEnquiry();

  const hasItems = ready && count > 0;
  const label = hasItems
    ? `Enquiry list — ${count} ${count === 1 ? "item" : "items"}`
    : "Enquiry list";

  if (variant === "icon") {
    return (
      <a
        href="/enquiry"
        aria-label={label}
        className={`relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-deep)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] transition ${className}`}
      >
        <Clipboard size={18} />
        {hasItems ? <CountBadge count={count} /> : null}
      </a>
    );
  }

  return (
    <a
      href="/enquiry"
      aria-label={label}
      className={`relative items-center gap-2 whitespace-nowrap rounded-md border border-[var(--color-border)] px-3 py-2 text-[var(--text-sm)] font-semibold text-[var(--color-deep)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] transition ${className}`}
    >
      <Clipboard size={16} />
      <span className="hidden sm:inline">Enquiry list</span>
      <span className="sm:hidden">List</span>
      {hasItems ? <CountBadge count={count} inline /> : null}
    </a>
  );
}

function CountBadge({ count, inline = false }: { count: number; inline?: boolean }) {
  const className = inline
    ? "ml-1 inline-flex min-w-[1.25rem] h-5 items-center justify-center rounded-full bg-[var(--color-accent)] px-1.5 text-[11px] font-bold text-[var(--color-deep)]"
    : "absolute -top-1.5 -right-1.5 inline-flex min-w-[1.25rem] h-5 items-center justify-center rounded-full bg-[var(--color-accent)] px-1 text-[11px] font-bold text-[var(--color-deep)] shadow-sm";
  return <span className={className} aria-hidden="true">{count}</span>;
}
