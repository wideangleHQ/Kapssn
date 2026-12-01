import { whyKapssn } from "@/data/catalog";
import { SectionHeader } from "./SectionHeader";

export function WhyKapssn() {
  return (
    <section
      id="why-kapssn"
      aria-labelledby="why-title"
      className="py-[var(--section-space)] bg-[var(--color-deep)] text-white"
    >
      <div className="container">
        <SectionHeader
          id="why-title"
          index="04"
          label="Why KAPSSN"
          tone="dark"
          title="One partner for the whole requirement."
          lede="Service scope, coverage and terms are confirmed per institution — nothing here is a blanket guarantee."
        />

        <ul role="list" className="grid sm:grid-cols-2 lg:grid-cols-3 border-l border-t border-white/12">
          {whyKapssn.map((r, i) => (
            <li key={r.title} className="border-r border-b border-white/12 p-6 lg:p-7">
              <span
                aria-hidden="true"
                className="block font-[family-name:var(--font-heading)] font-bold text-[var(--color-accent)] text-[length:var(--text-sm)] tracking-[0.1em]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-heading)] !text-white text-[length:var(--h4)] font-semibold leading-snug">
                {r.title}
              </h3>
              <p className="mt-2 text-[length:var(--text-sm)] text-white/65 leading-relaxed">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
