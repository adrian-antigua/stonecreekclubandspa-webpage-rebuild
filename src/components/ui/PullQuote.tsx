import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type PullQuoteProps = {
  quote: string;
  attribution: string;
  tone?: "stone" | "sand" | "slate" | "slate-2";
};

export function PullQuote({ quote, attribution, tone = "stone" }: PullQuoteProps) {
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
