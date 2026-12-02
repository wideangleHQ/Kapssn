import { solutions } from "@/data/catalog";
import { SolutionsStack } from "./SolutionsStack";

export function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-title">
      <SolutionsStack items={solutions}>
        <div className="container w-full pt-1 pb-3 xl:pb-3">
          <div className="flex flex-col gap-2 xl:flex-row xl:items-end xl:justify-between xl:gap-10">
            <div>
              <p className="section-index">Solutions</p>
              <h2
                id="solutions-title"
                className="mt-2 font-[family-name:var(--font-heading)] font-bold leading-[1.08] tracking-[-0.02em] text-[var(--color-deep)] text-[clamp(1.4rem,1rem+1.6vw,2.5rem)] xl:text-[clamp(1.75rem,0.9rem+1.1vw,2.25rem)]"
              >
                Start from the requirement, not the product.
              </h2>
            </div>
            <p className="hidden max-w-[34rem] text-[length:var(--text-sm)] leading-[1.55] text-[var(--color-muted)] md:block">
              Each solution groups the products an institution typically needs for one space or
              system. KAPSSN confirms scope and compatibility for your institution before any
              commitment.
            </p>
          </div>
        </div>
      </SolutionsStack>
    </section>
  );
}
