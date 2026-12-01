import { services } from "@/data/catalog";
import { ArrowRight } from "@/components/ui/icons";
import { SectionHeader } from "./SectionHeader";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-[var(--section-space)]">
      <div className="container">
        <SectionHeader
          id="services-title"
          index="05"
          label="Services & support"
          title="Support that continues after delivery."
          lede="KAPSSN coordinates installation, routine assistance and annual maintenance for supplied products. Scope, timing and eligibility are confirmed per institution."
          action={
            <a href="#consult" className="link-arrow">
              Ask about your institution <ArrowRight />
            </a>
          }
        />

        <ul role="list" className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.title} className="border-t-2 border-[var(--color-brand)] pt-5">
              <span aria-hidden="true" className="section-index">
                <b>{String(i + 1).padStart(2, "0")}</b>
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-heading)] text-[length:var(--h4)] font-semibold text-[var(--color-deep)] leading-snug">
                {s.title}
              </h3>
              <p className="mt-2 text-[length:var(--text-sm)] text-[var(--color-muted)] leading-relaxed">
                {s.blurb}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
