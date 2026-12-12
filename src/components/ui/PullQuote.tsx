import Image from "next/image";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type PullQuoteProps = {
  quote: string;
  attribution: string;
  tone?: "stone" | "sand" | "slate" | "slate-2";
  /** A club scene shown beside the quote. Alt describes the scene, never the reviewer. */
  image?: { src: string; alt: string };
};

export function PullQuote({ quote, attribution, tone = "stone", image }: PullQuoteProps) {
  if (!image) {
    return (
      <section className={cn(`tone-${tone}`, "section-y")}>
        <Reveal as="figure" className="container-site mx-auto flex max-w-5xl flex-col items-center gap-10 text-center">
          <span aria-hidden className="font-display text-[5rem] leading-none text-em">
            “
          </span>
          <blockquote className="-mt-10 font-display text-quote font-light italic text-balance text-fg">
            <p>{quote}</p>
          </blockquote>
          <figcaption className="eyebrow flex items-center gap-4 text-fg-muted">
            <span aria-hidden className="h-px w-10 bg-rule" />
            {attribution}
          </figcaption>
        </Reveal>
      </section>
    );
  }

  return (
    <section className={cn(`tone-${tone}`, "section-y")}>
      <figure className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden bg-surface lg:max-w-none">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 38vw, (min-width: 448px) 28rem, 100vw"
              className="zoom-img object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-10 lg:col-span-7">
          <span aria-hidden className="font-display text-[5rem] leading-none text-em">
            “
          </span>
          <blockquote className="-mt-10 font-display text-quote font-light italic text-pretty text-fg">
            <p>{quote}</p>
          </blockquote>
          <figcaption className="eyebrow flex items-center gap-4 text-fg-muted">
            <span aria-hidden className="h-px w-10 bg-rule" />
            {attribution}
          </figcaption>
        </Reveal>
      </figure>
    </section>
  );
}
