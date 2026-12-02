"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight } from "@/components/ui/icons";

type Item = { slug: string; title: string; need: string; outcome: string; components: string[] };

/** Colour per card: deep + brand navy lead, white for contrast, amber used once. */
const tones = ["deep", "brand", "white", "amber", "deep"] as const;
/** Per-card entry offsets (svh) so the cards rise as an overlapping wave, not a queue. */
const rise = [72, 96, 62, 88, 76];

/** Reduced motion gets the plain grid (CSS handles it too, before hydration). */
const STATIC = "(prefers-reduced-motion: reduce)";

/** easeOutBack: quick approach with a small, controlled settle past the target. */
const settle = (t: number) => {
  const u = t - 1;
  return 1 + 2.1 * u * u * u + 1.1 * u * u;
};

/**
 * Scroll-driven stack. The wrapper is tall; the stage inside is sticky. Scroll position
 * becomes per-card progress (--q0..--q4), which the CSS turns into transforms. In the
 * static fallback (reduced motion / short screens) no variables are set and the CSS lays
 * the cards out as a normal grid.
 */
export function SolutionsStack({ items, children }: { items: Item[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(items.length - 1);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mq = window.matchMedia(STATIC);
    const stage = el.firstElementChild as HTMLElement;
    let raf = 0;

    /** Pinned stack only if every card's content fits its card; otherwise use the static grid. */
    const measure = () => {
      el.removeAttribute("data-static");
      const fits = [...el.querySelectorAll<HTMLElement>(".sol-card")].every(
        (c) => c.scrollHeight <= c.clientHeight + 1,
      );
      if (mq.matches || !fits) el.setAttribute("data-static", "true");
      request();
    };

    const update = () => {
      raf = 0;
      if (mq.matches || el.dataset.static) {
        items.forEach((_, i) => el.style.removeProperty(`--q${i}`));
        return;
      }
      const ih = window.innerHeight;
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const r = el.getBoundingClientRect();
      // Starts a little before the stage pins, ends shortly before it releases (a brief hold).
      const from = top + ih * 0.35;
      const to = ih - r.height + ih * 0.1;
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
      const n = items.length;
      const w = 0.45; // each card's share of the timeline; neighbours overlap heavily
      const step = (1 - w) / (n - 1);
      items.forEach((_, i) => {
        const t = Math.min(1, Math.max(0, (p - i * step) / w));
        el.style.setProperty(`--q${i}`, settle(t).toFixed(4));
      });
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("scroll", request, { passive: true });
    // Re-measure when the viewport or the text content changes size (fonts loading, wrapping).
    // measure() is idempotent, so toggling data-static inside it settles instead of looping.
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    el.querySelectorAll(".sol-body").forEach((b) => ro.observe(b));
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
      ro.disconnect();
      mq.removeEventListener("change", measure);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <div ref={root} className="sol" style={{ "--n": items.length } as CSSProperties}>
      <div className="sol-stage">
        {children}
        <div className="container min-h-0 w-full flex-1">
          <ol role="list" className="sol-area">
            {items.map((s, i) => (
              <li
                key={s.slug}
                tabIndex={0}
                data-active={active === i}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`sol-card sol-t-${tones[i % tones.length]}`}
                style={
                  {
                    "--i": i,
                    "--q": `var(--q${i}, 1)`,
                    "--oy": rise[i % rise.length],
                    "--sg": i % 2 ? -1 : 1,
                  } as CSSProperties
                }
              >
                <div className="sol-head">
                  <span aria-hidden="true" className="sol-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="sol-title">{s.title}</h3>
                </div>

                <div className="sol-body">
                  <p>
                    <span className="sol-label">Requirement</span>
                    {s.need}
                  </p>
                  <p>
                    <span className="sol-label">Outcome</span>
                    {s.outcome}
                  </p>
                  <div>
                    <span className="sol-label">Components</span>
                    <ul role="list" className="flex flex-wrap gap-1.5">
                      {s.components.map((c) => (
                        <li key={c} className="sol-tag">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a href="#consult" className="sol-link">
                    Discuss this solution <ArrowRight />
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
