"use client";

import { useEnquiry } from "@/lib/enquiry-store";
import { Clipboard, ArrowRight } from "@/components/ui/icons";

export function EnquiryCta() {
  const { count, ready } = useEnquiry();
  const hasItems = ready && count > 0;

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-title"
      className="py-[var(--section-space-compact)]"
    >
      <div className="container">
        <div className="card p-6 sm:p-8 grid gap-6 md:grid-cols-12 items-center">
          <div className="md:col-span-1 flex md:block">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[var(--color-brand)] text-white">
              <Clipboard />
            </span>
          </div>
          <div className="md:col-span-7">
            <h2
              id="enquiry-title"
              className="font-[family-name:var(--font-heading)] text-[length:var(--h3)] font-semibold text-[var(--color-deep)] leading-tight"
            >
              Build a shortlist, then talk to us.
            </h2>
            <p className="mt-2 text-[var(--color-muted)] max-w-xl leading-relaxed">
              The enquiry list is a shortlist — not a cart. Add anything you want to discuss,
              and the KAPSSN team will follow up with specifications, availability and the
              next steps. No account, no checkout, no payment.
            </p>
            <p className="mt-2 text-[var(--text-xs)] text-[var(--color-muted)]">
              Your shortlist is stored on this browser only.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-wrap md:justify-end gap-3">
            <a href="/enquiry" className="btn btn-primary">
              {hasItems ? `View enquiry list (${count})` : "View enquiry list"}
              <ArrowRight />
            </a>
            <a href="#products" className="btn btn-secondary">
              Browse products
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
