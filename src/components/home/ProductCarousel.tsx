"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "@/components/ui/icons";

/**
 * Horizontal scroll-snap carousel. Slides are server-rendered children; this
 * component only owns the track and the prev/next controls. No autoplay.
 * Touch/trackpad swipe and keyboard scrolling are native.
 */
export function ProductCarousel({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft <= 1,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
      });
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update); // also fires once on observe, giving the initial state
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  /** Move by the number of fully visible cards, landing exactly on a snap point. */
  const page = (dir: 1 | -1) => {
    const el = track.current;
    const [a, b] = [el?.children[0], el?.children[1]] as (HTMLElement | undefined)[];
    if (!el || !a || !b) return;
    const step = b.offsetLeft - a.offsetLeft;
    const gap = step - a.offsetWidth;
    const visible = Math.max(1, Math.floor((el.clientWidth + gap + 1) / step));
    const index = Math.round(el.scrollLeft / step) + dir * visible;
    el.scrollTo({ left: Math.min(Math.max(index, 0) * step, el.scrollWidth - el.clientWidth) });
  };

  const ctl =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-brand)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-surface)] disabled:cursor-not-allowed disabled:text-[var(--color-muted)]/50 disabled:hover:border-[var(--color-border)] disabled:hover:bg-white";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="mb-3 flex justify-end gap-2">
        <button type="button" className={ctl} aria-label="Previous products" disabled={edge.start} onClick={() => page(-1)}>
          <ArrowRight className="rotate-180" />
        </button>
        <button type="button" className={ctl} aria-label="Next products" disabled={edge.end} onClick={() => page(1)}>
          <ArrowRight />
        </button>
      </div>
      <ul
        ref={track}
        role="list"
        tabIndex={0}
        aria-label={`${label} — scroll horizontally`}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-1 motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </div>
  );
}
