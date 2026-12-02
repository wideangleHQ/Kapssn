import Image, { type StaticImageData } from "next/image";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ArrowRight } from "@/components/ui/icons";
import type { PlaceholderTone } from "@/data/catalog";
import boardsImg from "@/assets/Images/Categories/Boards & Presentation.png";
import institutionalImg from "@/assets/Images/Categories/Institutional & Custom Products.png";
import laboratoryImg from "@/assets/Images/Categories/Laboratory Solutions.png";
import sanitaryImg from "@/assets/Images/Categories/Sanitary Solutions.png";
import smartImg from "@/assets/Images/Categories/Smart Classroom & Technology.png";

type Tile = {
  title: string;
  blurb: string;
  image?: StaticImageData;
  /** Used only if `image` is missing, so the card never renders empty. */
  fallback: PlaceholderTone;
  /** The Boards asset is a wide, low-resolution strip: show it whole instead of cropping. */
  fit: "cover" | "contain";
  /** Grid placement: 2-col (md) and 12-col (xl) spans. */
  span: string;
  /** Image has its own dark-blue backdrop: white text, card backed with the same blue. */
  onImage?: boolean;
};

/*
 * Five categories, one per asset in src/assets/Images/Categories.
 * Desktop (xl+): row 1 = three equal cards, row 2 = wide Boards + Institutional.
 * Cards overlay text on image when 400px+ wide, otherwise stack text above image.
 * ponytail: every card links to #consult until category routes exist.
 */
const tiles: Tile[] = [
  { title: "Smart Classroom & Technology", blurb: "Digital podiums, paging and PA systems, projectors and OPS PCs.",
    image: smartImg, fallback: "podium", fit: "cover", span: "xl:col-[1/5] xl:row-[1]", onImage: true },
  { title: "Laboratory Solutions", blurb: "Physics, Chemistry, Biology and Composite Laboratories.",
    image: laboratoryImg, fallback: "laboratory", fit: "cover", span: "xl:col-[5/9] xl:row-[1]" },
  { title: "Boards & Presentation", blurb: "Writing and premium boards, interactive displays and digital signage.",
    image: boardsImg, fallback: "board", fit: "contain", span: "md:col-span-2 xl:col-[1/8] xl:row-[2]" },
  { title: "Sanitary Solutions", blurb: "Sanitary Incinerators and Vending Machines.",
    image: sanitaryImg, fallback: "hygiene", fit: "cover", span: "xl:col-[9/13] xl:row-[1]" },
  { title: "Institutional & Custom Products", blurb: "Customised educational products for requirements outside the standard catalogue.",
    image: institutionalImg, fallback: "classroom", fit: "cover", span: "xl:col-[8/13] xl:row-[2]" },
];

export function Categories() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-title"
      className="bg-[#E6EAF0] py-[var(--section-space)]"
    >
      <div className="container">
        <header className="grid gap-4 md:grid-cols-12 md:items-end md:gap-8 mb-6 xl:mb-8">
          <div className="md:col-span-8">
            <p className="section-index">Explore our catalogue</p>
            <h2
              id="categories-title"
              className="mt-3 font-[family-name:var(--font-heading)] font-bold leading-[1.05] tracking-[-0.025em] text-[var(--color-deep)] text-[clamp(2rem,1.2rem+2.6vw,3.5rem)]"
            >
              Everything Your Institution Needs.
            </h2>
          </div>
          <p className="md:col-span-4 text-[length:var(--text-base)] font-medium leading-[1.6] text-[var(--color-muted)] max-w-[24rem]">
            Explore educational products and institutional equipment across our catalogue.
          </p>
        </header>

        <ul
          role="list"
          className="grid gap-3 md:grid-cols-2 xl:grid-cols-12 xl:gap-4"
        >
          {tiles.map((t) => (
            <li key={t.title} className={`@container flex ${t.span}`}>
              <CategoryCard tile={t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CategoryCard({ tile }: { tile: Tile }) {
  const { title, blurb, image, fallback, fit, onImage } = tile;
  return (
    <a
      href="#consult"
      className={`group relative isolate flex w-full flex-col justify-between gap-4 overflow-hidden rounded-[var(--radius-xl)] border ${
        onImage ? "border-transparent bg-[rgb(18,62,120)]" : "border-[var(--color-border)] bg-white hover:border-[var(--color-brand)]"
      } transition-colors focus-visible:outline-offset-4 @min-[400px]:min-h-[18rem]`}
    >
      <div
        className={`relative z-10 p-[clamp(1.25rem,2vw,1.75rem)] @min-[400px]:max-w-[44%]`}
      >
        <h3 className={`font-[family-name:var(--font-heading)] text-[clamp(1.3rem,1rem+0.9vw,1.625rem)] font-bold leading-[1.12] tracking-[-0.015em] ${onImage ? "text-white" : "text-[var(--color-deep)]"}`}>
          {title}
        </h3>
        <p className={`mt-2 text-[length:var(--text-sm)] leading-[1.5] ${onImage ? "text-white" : "text-[var(--color-muted)]"}`}>{blurb}</p>
      </div>

      {/* Image: below the text on mobile; fills the card (right-anchored) once the card is 400px+ wide (container query). */}
      <div
        className={`relative w-full overflow-hidden ${
          fit === "contain" ? "aspect-[632/190]" : "aspect-[4/3]"
        } @min-[400px]:absolute @min-[400px]:inset-0 @min-[400px]:aspect-auto`}
      >
        {image ? (
          <Image
            src={image}
            alt={`${title} — KAPSSN product range`}
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none ${
              fit === "contain"
                ? "object-contain object-right-bottom origin-bottom-right"
                : "object-cover object-right origin-right"
            }`}
          />
        ) : (
          <PlaceholderImage tone={fallback} decorative className="!aspect-auto h-full w-full" />
        )}
      </div>

      <span className={`relative z-10 order-last inline-flex items-center gap-1.5 px-[clamp(1.25rem,2vw,1.75rem)] pb-[clamp(1.25rem,2vw,1.75rem)] text-[length:var(--text-sm)] font-medium ${onImage ? "text-white" : "text-[var(--color-brand)]"}`}>
        Explore
        <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </a>
  );
}
