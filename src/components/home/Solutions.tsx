import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ArrowRight } from "@/components/ui/icons";
import { solutions } from "@/data/catalog";
import { SectionHeader } from "./SectionHeader";

export function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="py-[var(--section-space)]">
      <div className="container">
        <SectionHeader
          id="solutions-title"
          index="03"
          label="Solutions"
          title="Start from the requirement, not the product."
          lede="Each solution groups the products an institution typically needs for one space or system. KAPSSN confirms scope and compatibility for your institution before any commitment."
        />

        <ol role="list" className="border-b border-[var(--color-border)]">
          {solutions.map((s, i) => (
            <li
              key={s.slug}
              className="group grid gap-5 border-t border-[var(--color-border)] py-7 lg:py-8 md:grid-cols-12 md:gap-x-6 lg:gap-x-8 items-start"
            >
              <div className="md:col-span-5 lg:col-span-4 flex gap-4 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="font-[family-name:var(--font-heading)] font-bold text-[length:var(--h2)] leading-none text-[var(--color-border)] group-hover:text-[var(--color-accent)] transition-colors"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--h4)] font-semibold text-[var(--color-deep)] leading-snug">
                    {s.title}
                  </h3>
                  <div className="mt-4 w-28 sm:w-36 rounded-md overflow-hidden border border-[var(--color-border)]">
                    <PlaceholderImage tone={s.tone} ratio="4/3" decorative />
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 lg:col-span-5 grid gap-3 text-[length:var(--text-base)] leading-relaxed">
                <p className="text-[var(--color-ink)]">
                  <span className="section-index block mb-1">Requirement</span>
                  {s.need}
                </p>
                <p className="text-[var(--color-muted)]">
                  <span className="section-index block mb-1">Outcome</span>
                  {s.outcome}
                </p>
              </div>

              <div className="md:col-span-12 lg:col-span-3 md:pl-[calc(var(--h2)+1.25rem)] lg:pl-0">
                <p className="section-index mb-2">Components</p>
                <ul className="flex flex-wrap gap-1.5">
                  {s.components.map((c) => (
                    <li
                      key={c}
                      className="text-[length:var(--text-xs)] font-medium border border-[var(--color-border)] text-[var(--color-deep)] rounded px-2 py-1"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
                <a href="#consult" className="link-arrow mt-4">
                  Discuss this solution <ArrowRight />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
