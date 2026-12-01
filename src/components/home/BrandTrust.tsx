import type { CSSProperties, ReactNode } from "react";

const words = ["Knowledge", "Academic", "Products", "Single", "Solution", "Network"];

type Tone = "navy" | "brand" | "white" | "surface";

const toneClass: Record<Tone, string> = {
  navy: "bg-[var(--color-deep)] text-white/75 [&_h3]:!text-white",
  brand: "bg-[var(--color-brand)] text-white/80 [&_h3]:!text-white",
  white: "bg-white border border-[var(--color-border)] text-[var(--color-muted)]",
  surface: "bg-[var(--color-surface)] text-[var(--color-muted)]",
};

const labelClass: Record<Tone, string> = {
  navy: "!text-white/55",
  brand: "!text-white/60",
  white: "",
  surface: "",
};

/** Card heading sizes: display for the lead card / the year, standard for the rest. */
const headingSize = {
  display:
    "text-[clamp(2.25rem,1.2rem+2.8vw,4rem)] lg:text-[clamp(2.25rem,6vh,4.25rem)] leading-[1.02]",
  year: "text-[clamp(3.25rem,2.2rem+4.5vw,6.25rem)] lg:text-[clamp(3.25rem,8vh,6.25rem)] leading-[0.9] tracking-[-0.04em]",
  standard:
    "text-[clamp(1.625rem,1.2rem+1.6vw,2.75rem)] lg:text-[clamp(1.75rem,3vh+0.7vw,2.75rem)] leading-[1.05]",
};

function Card({
  tone,
  label,
  heading,
  size = "standard",
  children,
  className = "",
  delay = 0,
}: {
  tone: Tone;
  label: string;
  heading: ReactNode;
  size?: keyof typeof headingSize;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <article
      className={`reveal-card flex min-h-0 flex-col justify-between gap-4 rounded-[var(--radius-lg)] p-[clamp(1.25rem,2vw,2rem)] lg:gap-3 lg:p-[clamp(1rem,2vh,1.75rem)] ${toneClass[tone]} ${className}`}
      style={{ "--reveal-delay": `${delay}%` } as CSSProperties}
    >
      <p className={`section-index ${labelClass[tone]}`}>{label}</p>
      <div className="min-h-0">
        <h3
          className={`font-[family-name:var(--font-heading)] font-bold tracking-[-0.025em] ${headingSize[size]}`}
        >
          {heading}
        </h3>
        <div className="mt-2.5 max-w-[34rem] text-[clamp(1rem,0.92rem+0.3vw,1.1875rem)] leading-[1.5] lg:mt-2 lg:text-[clamp(0.95rem,1.35vh+0.25vw,1.1875rem)]">
          {children}
        </div>
      </div>
    </article>
  );
}

export function BrandTrust() {
  return (
    <section
      aria-labelledby="about-kapssn"
      className="bg-white py-[var(--section-space)] lg:h-screen lg:min-h-[44rem] lg:py-[clamp(1.25rem,2.5vh,2rem)]"
    >
      <h2 id="about-kapssn" className="sr-only">
        About KAPSSN
      </h2>
      <div className="container grid gap-4 md:grid-cols-2 lg:h-full lg:grid-cols-12 lg:grid-rows-[minmax(0,0.85fr)_minmax(0,1.25fr)_minmax(0,1.05fr)] lg:gap-4">
        <Card
          tone="navy"
          label="What KAPSSN stands for"
          size="display"
          heading={words.map((w) => (
            <span key={w} className="block">
              <span className="text-[var(--color-accent)]">{w[0]}</span>
              {w.slice(1)}
              <span className="text-white/40">.</span>
            </span>
          ))}
          className="md:col-span-2 lg:col-span-7 lg:row-span-2"
        >
          <p>
            Six words, one idea: knowledge and academic products, brought together as a single
            solution network for institutions.
          </p>
        </Card>

        <Card tone="surface" label="Established" heading="2019" size="year" className="lg:col-span-5" delay={8}>
          <p>Established in Odisha.</p>
        </Card>

        <Card
          tone="white"
          label="About KAPSSN"
          heading="One Network. Multiple Requirements."
          className="lg:col-span-5"
          delay={16}
        >
          <p>
            An educational procurement partner — not a shopping site. KAPSSN brings products,
            hardware and institutional solutions into one network, so institutions don’t have to
            coordinate many unrelated suppliers.
          </p>
        </Card>

        <Card tone="brand" label="Focus" heading="Educational Procurement" className="lg:col-span-4">
          <p>
            Connecting educational institutions with the products they need — and a simpler way to
            procure them.
          </p>
        </Card>

        <Card
          tone="surface"
          label="Scope"
          heading={
            <>
              Products. Solutions. <span className="text-[var(--color-brand)]">Support.</span>
            </>
          }
          className="lg:col-span-5"
          delay={8}
        >
          <p>
            From classroom technology and laboratories to communication systems and campus
            hygiene — with installation, AMC and technical assistance alongside.
          </p>
        </Card>

        <Card
          tone="white"
          label="Mission"
          heading={
            <>
              Made in <span className="text-[var(--color-brand)]">India.</span>
            </>
          }
          className="md:col-span-2 lg:col-span-3 border-t-4 !border-t-[var(--color-accent)]"
          delay={16}
        >
          <p>Promoting and supporting products made in India.</p>
        </Card>
      </div>
    </section>
  );
}
