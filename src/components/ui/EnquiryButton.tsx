"use client";

import { useEnquiry, type EnquiryItem } from "@/lib/enquiry-store";
import { Check, Plus, Minus } from "./icons";

type Props = {
  item: EnquiryItem;
  className?: string;
  size?: "sm" | "md";
};

export function EnquiryButton({ item, className = "", size = "sm" }: Props) {
  const { has, add, remove, ready } = useEnquiry();
  const added = has(item.slug);

  const onClick = () => {
    if (added) remove(item.slug);
    else add(item);
  };

  const label = added ? "Added to Enquiry" : "Add to Enquiry";
  const hover = added ? "Remove from Enquiry" : label;
  const pad = size === "md" ? "py-2.5 px-3.5" : "py-2 px-3";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!ready}
      aria-pressed={added}
      className={`inline-flex items-center justify-center gap-1.5 rounded-md border text-[var(--text-sm)] font-semibold transition group ${pad} ${
        added
          ? "bg-[var(--color-brand)] text-white border-[var(--color-brand)] hover:bg-[var(--color-brand-600)]"
          : "bg-white text-[var(--color-brand)] border-[var(--color-border)] hover:border-[var(--color-brand)] hover:bg-[var(--color-surface)]"
      } ${className}`}
      title={hover}
    >
      {added ? (
        <>
          <Check size={14} className="group-hover:hidden" />
          <Minus size={14} className="hidden group-hover:block" />
          <span className="group-hover:hidden">Added</span>
          <span className="hidden group-hover:inline">Remove</span>
        </>
      ) : (
        <>
          <Plus size={14} />
          <span>Add to Enquiry</span>
        </>
      )}
    </button>
  );
}
