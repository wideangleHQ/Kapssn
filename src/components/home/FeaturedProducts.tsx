import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { EnquireNowButton } from "@/components/ui/EnquireNowButton";
import { ArrowRight, Check } from "@/components/ui/icons";
import { featuredProducts, type Product } from "@/data/catalog";
import { SectionHeader } from "./SectionHeader";
import { ProductCarousel } from "./ProductCarousel";

/* ponytail: no product detail route exists yet; Know More points at the same target the old "View details" did. */
const detailHref = "#consult";

const action =
  "inline-flex min-w-0 items-center justify-center whitespace-nowrap rounded-md border px-2 min-h-11 text-[13px] sm:text-[length:var(--text-sm)] font-semibold leading-none transition-colors";

export function FeaturedProducts() {
  const total = featuredProducts.length;
  return (
    <section
      id="products"
      aria-labelledby="featured-title"
      className="py-[var(--section-space)] bg-white"
    >
      <div className="container">
        <SectionHeader
          bare
          id="featured-title"
          label="Featured products"
          title="Selected from the KAPSSN catalogue."
          lede="Shortlist anything relevant. The KAPSSN team follows up with verified specifications, availability and installation details."
          action={
            <a href="#categories" className="link-arrow">
              Browse all categories <ArrowRight />
            </a>
          }
        />

        <ProductCarousel label="Featured products">
          {featuredProducts.map((p, i) => (
            <li
              key={p.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}`}
              className="flex shrink-0 snap-start basis-[82%] min-[480px]:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)] xl:basis-[calc((100%-3rem)/4)]"
            >
              <ProductCard product={p} />
            </li>
          ))}
        </ProductCarousel>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card overflow-hidden flex w-full flex-col transition-colors hover:border-[var(--color-brand)]">
      <div className="bg-white">
        <PlaceholderImage tone={product.tone} ratio="16/9" label={`${product.name} — placeholder image`} />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--color-brand)]">
          {product.category}
        </p>
        <h3 className="mt-2 min-h-[2.6em] font-[family-name:var(--font-heading)] text-[length:var(--text-lg)] font-semibold leading-[1.3] text-[var(--color-deep)] break-words">
          {product.name}
        </h3>
        <p className="mt-2 min-h-[3.2em] line-clamp-2 text-[length:var(--text-sm)] leading-[1.6] text-[var(--color-muted)]">
          {product.blurb}
        </p>

        <ul role="list" className="mt-2.5 space-y-1 text-[length:var(--text-sm)] text-[var(--color-ink)]">
          {product.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check size={14} className="mt-[0.2em] shrink-0 text-[var(--color-brand)]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* Always one row, always at the bottom: two equal columns. */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <a
            href={detailHref}
            aria-label={`Know more about ${product.name}`}
            className={`${action} border-[var(--color-brand)] bg-white text-[var(--color-brand)] hover:bg-[var(--color-surface)]`}
          >
            Know More
          </a>
          <EnquireNowButton
            item={{ slug: product.slug, name: product.name, category: product.category }}
            className={`${action} cursor-pointer border-[var(--color-brand)] bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-600)] disabled:cursor-not-allowed disabled:opacity-60`}
          />
        </div>
      </div>
    </article>
  );
}
