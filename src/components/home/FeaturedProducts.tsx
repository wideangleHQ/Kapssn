import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { EnquiryButton } from "@/components/ui/EnquiryButton";
import { ArrowRight } from "@/components/ui/icons";
import { featuredProducts, type Product } from "@/data/catalog";
import { SectionHeader } from "./SectionHeader";

export function FeaturedProducts() {
  return (
    <section
      id="products"
      aria-labelledby="featured-title"
      className="mt-[var(--section-space)] py-[var(--section-space)] bg-[var(--color-surface)]"
    >
      <div className="container">
        <SectionHeader
          id="featured-title"
          index="02"
          label="Featured products"
          title="Selected from the KAPSSN catalogue."
          lede="Shortlist anything relevant. The KAPSSN team follows up with verified specifications, availability and installation details."
          action={
            <a href="#categories" className="link-arrow">
              Browse all categories <ArrowRight />
            </a>
          }
        />

        <ul
          role="list"
          className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {featuredProducts.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card overflow-hidden flex flex-col h-full transition-colors hover:border-[var(--color-brand)]">
      <div className="bg-white">
        <PlaceholderImage tone={product.tone} ratio="4/3" label={`${product.name} — placeholder image`} />
      </div>
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--color-brand)]">
          {product.category}
        </p>
        <h3 className="mt-2 font-[family-name:var(--font-heading)] text-[var(--text-lg)] font-semibold text-[var(--color-deep)] leading-snug min-w-0 break-words">
          {product.name}
        </h3>
        <p className="mt-2 text-[var(--text-sm)] text-[var(--color-muted)] leading-relaxed">
          {product.blurb}
        </p>
        <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-3 flex-wrap">
          <a href="#consult" className="link-arrow">
            View details <ArrowRight />
          </a>
          <EnquiryButton
            item={{ slug: product.slug, name: product.name, category: product.category }}
          />
        </div>
      </div>
    </article>
  );
}
