import type { Stat } from "@/content/site";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type StatBandProps = {
  stats: Stat[];
  /** Accessible name for the region. */
  title?: string;
  tone?: "stone" | "sand" | "slate" | "slate-2";
};

/** Four large serif figures with hairline dividers. */
export function StatBand({ stats, title = "Stone Creek by the numbers", tone = "slate-2" }: StatBandProps) {
  return (
    <section aria-label={title} className={cn(`tone-${tone}`, "py-20 sm:py-24")}>
      <div className="container-site">
        <ul className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              as="li"
              key={stat.label}
              delay={i * 100}
              className={cn(
                "flex flex-col gap-4 border-line pr-4 pt-8 pb-10 sm:pr-8 lg:pb-0",
                i % 2 === 1 && "border-l pl-5 sm:pl-8",
                i >= 2 && "border-t lg:border-t-0",
                i === 2 && "lg:border-l lg:pl-8",
              )}
            >
              <p className="font-display text-[3.5rem] font-light leading-none text-fg sm:text-[4.5rem] lg:text-[5.5rem]">
                {stat.labelFirst ? (
                  <>
                    <span className="sr-only">{stat.label} </span>
                    {stat.value}
                  </>
                ) : (
                  stat.value
                )}
              </p>
              <p className="eyebrow text-fg">{stat.label}</p>
              <p className="max-w-xs text-small text-fg-muted">{stat.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
