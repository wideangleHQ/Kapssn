import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ArrowRight } from "@/components/ui/icons";
import { categories, type Category } from "@/data/catalog";
import { SectionHeader } from "./SectionHeader";

export function Categories() {
  const featured = categories.slice(0, 3);
  const rest = categories.slice(3);

  return (
    <section id="categories" aria-labelledby="categories-title" className="pt-[var(--section-space)]">
      <div className="container">
        <SectionHeader
          id="categories-title"
          index="01"
          label="Product categories"
          title="Twelve categories. One point of contact."
          lede="Browse by category — each one maps to a real institutional requirement, from classroom teaching to campus-wide communication."
          action={
            <a href="#consult" className="link-arrow">
              Need help choosing? <ArrowRight />
            </a>
          }
        />

        <div className="grid gap-5 lg:gap-6 md:grid-cols-2 lg:grid-cols-12">
          {featured.map((c, i) => (
            <CategoryCard
              key={c.slug}
              category={c}
              n={i + 1}
              large={i === 0}
              className={i === 0 ? "md:col-span-2 lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}
            />
          ))}
        </div>

        <ul role="list" className="mt-5 lg:mt-6 grid gap-5 lg:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((c, i) => (
            <li key={c.slug} className="flex">
              <CategoryCard category={c} n={i + 4} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CategoryCard({
  category,
  n,
  large = false,
  className = "",
}: {
  category: Category;
  n: number;
  large?: boolean;
  className?: string;
}) {
  return (
    <a
      href="#consult"
      className={`group card overflow-hidden flex flex-col transition-colors hover:border-[var(--color-brand)] ${className}`}
    >
      <PlaceholderImage
        tone={category.tone}
        ratio={large ? "16/9" : "3/2"}
        label={`${category.title} — placeholder image`}
        className={large ? "lg:flex-1 lg:!aspect-auto lg:min-h-[18rem]" : ""}
      />
      <div className={`flex flex-col ${large ? "p-6 lg:p-7" : "p-5"}`}>
        <p className="section-index">
          <b>{String(n).padStart(2, "0")}</b>
          {category.tag}
        </p>
        <h3
          className={`mt-2 font-[family-name:var(--font-heading)] font-semibold text-[var(--color-deep)] leading-snug ${
            large ? "text-[length:var(--h3)]" : "text-[length:var(--h4)]"
          }`}
        >
          {category.title}
        </h3>
        <p className="mt-2 text-[length:var(--text-sm)] text-[var(--color-muted)] leading-relaxed">
          {category.blurb}
        </p>
        <span className="mt-4 link-arrow self-start">
          Explore category <ArrowRight />
        </span>
      </div>
    </a>
  );
}
