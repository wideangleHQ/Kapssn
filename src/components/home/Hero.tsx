import Image from "next/image";
import heroImg from "@/assets/Images/Hero Section/Hero Section Image.png";
import { ArrowRight } from "@/components/ui/icons";

/*
 * Desktop (lg+): the hero fills the viewport below the header.
 *   row 1: headline, full width.
 *   row 2: copy + CTAs (bottom-left) · illustration filling the remaining height, anchored top-right
 *          and pulled up (.hero-art) so it overlaps the lower part of the headline.
 * Below lg: headline → illustration → copy + CTAs, in natural flow.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-white lg:h-[calc(100svh-var(--header-height))] lg:min-h-[38rem]"
    >
      <div className="container grid h-full grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-x-8 pt-[clamp(1.75rem,3.5vw,3rem)] pb-[clamp(2rem,3vw,2.5rem)]">
        <h1 id="hero-title" className="hero-title lg:col-span-12 lg:whitespace-nowrap lg:row-start-1">
          <span className="block">Every space.</span>
          <span className="block">
            <span className="block sm:inline">Better</span>{" "}
            <span className="text-[var(--color-brand)]">equipped.</span>
          </span>
        </h1>

        <div className="order-3 lg:order-none relative z-20 lg:col-[1/4] lg:row-start-2 lg:self-end lg:pb-2 mt-8 md:mt-10 lg:mt-0 md:grid md:grid-cols-2 md:gap-8 lg:block">
          <div>
            <span aria-hidden="true" className="block h-[3px] w-10 bg-[var(--color-accent)]" />
            <p className="mt-4 text-[clamp(0.9375rem,0.9rem+0.2vw,1.0625rem)] font-medium leading-[1.65] text-[var(--color-muted)] max-w-[22rem]">
              Educational products, technology and institutional solutions — connected
              through one network.
            </p>
          </div>
          <div className="mt-6 md:mt-0 lg:mt-6 flex flex-col sm:flex-row md:flex-col lg:flex-row sm:flex-wrap gap-3 md:self-end lg:items-start">
            <a href="#categories" className="btn btn-primary">
              Explore products <ArrowRight />
            </a>
            <a href="#consult" className="btn btn-secondary">
              Discuss your requirement
            </a>
          </div>
        </div>

        <div className="order-2 lg:order-none hero-art relative z-10 lg:col-[4/13] xl:col-[3/13] lg:row-start-2 min-h-0 pointer-events-none select-none">
          <Image
            src={heroImg}
            alt="Illustration of educators with an interactive display, writing board, podium, speaker, conference camera and classroom equipment"
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="w-full h-auto lg:h-full lg:object-contain lg:object-[right_top]"
          />
        </div>
      </div>
    </section>
  );
}
