"use client";

import { useEnquiry, type EnquiryItem } from "@/lib/enquiry-store";

/**
 * Adds the product to the enquiry shortlist (the store ignores duplicates)
 * and moves the visitor on to the consultation / enquiry section.
 * ponytail: the standalone /enquiry page doesn't exist yet; point `next` there when it does.
 */
export function EnquireNowButton({
  item,
  className = "",
  next = "#consult",
}: {
  item: EnquiryItem;
  className?: string;
  next?: string;
}) {
  const { add, ready } = useEnquiry();
  return (
    <button
      type="button"
      disabled={!ready}
      onClick={() => {
        add(item);
        window.location.hash = next;
      }}
      aria-label={`Enquire now about ${item.name}`}
      className={className}
    >
      Enquire Now
    </button>
  );
}
