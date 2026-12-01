const verbs = ["Help.", "Promote.", "Support."];

export function MadeInIndia() {
  return (
    <section
      id="made-in-india"
      aria-labelledby="mii-title"
      className="bg-[var(--color-surface)] py-[var(--section-space)]"
    >
      <div className="container grid gap-10 lg:grid-cols-12 lg:gap-8 items-center">
        <div className="lg:col-span-6">
          <p className="section-index">
            <b>06</b>Brand mission
          </p>
          <h2
            id="mii-title"
            className="mt-5 font-[family-name:var(--font-heading)] font-bold text-[length:var(--h1)] leading-[1.02] tracking-[-0.025em] text-[var(--color-deep)]"
          >
            Supporting products{" "}
            <span className="text-[var(--color-brand)] [box-shadow:inset_0_-0.22em_0_rgb(249_185_67/0.55)]">
              made in India.
            </span>
          </h2>
          <p className="mt-6 text-[length:var(--text-lg)] text-[var(--color-muted)] max-w-[34rem] leading-relaxed">
            KAPSSN’s stated mission is to help, promote and support products made in India.
            Wherever practical, the catalogue favours Indian products and the institutional
            solutions built around them.
          </p>
          <p className="mt-3 text-[length:var(--text-xs)] text-[var(--color-muted)]">
            A mission statement, not a certification claim.
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <div
            aria-hidden="true"
            className="rounded-xl bg-[var(--color-brand)] text-white p-[clamp(1.75rem,4vw,3rem)]"
          >
            <ul className="font-[family-name:var(--font-heading)] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[clamp(2.25rem,1.4rem+3.6vw,4.25rem)]">
              {verbs.map((v, i) => (
                <li key={v} className={i === 1 ? "text-[var(--color-accent)]" : ""}>
                  {v}
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-5 border-t border-white/20 flex items-center justify-between gap-4 text-[length:var(--text-sm)] text-white/75">
              <span>Made in India</span>
              <span>KAPSSN · Est. 2019</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
