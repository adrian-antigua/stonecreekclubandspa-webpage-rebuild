import type { Membership } from "@/content/site";
import { Reveal } from "./Reveal";

type MembershipRatesProps = {
  memberships: Membership[];
  /** Heading level for each tier name. */
  headingLevel?: "h2" | "h3";
};

/** Three membership tiers as hairline-ruled editorial cards with the monthly rate set large. */
export function MembershipRates({ memberships, headingLevel: Heading = "h3" }: MembershipRatesProps) {
  return (
    <ul className="grid gap-px bg-line md:grid-cols-3">
      {memberships.map((m, i) => (
        <Reveal as="li" key={m.name} delay={i * 100} className="flex flex-col bg-bg p-8 sm:p-10">
          <p className="eyebrow flex items-center gap-4 text-fg-muted">
            <span className="tabular-nums text-fg">{String(i + 1).padStart(2, "0")}</span>
            <span aria-hidden className="h-px w-8 bg-rule" />
            Membership
          </p>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 border-b border-line pb-8">
            <Heading className="font-display text-[2.375rem] font-normal leading-none text-fg">{m.name}</Heading>
            <p className="text-right text-small text-fg-muted">
              <span className="block font-display text-[2.75rem] font-light leading-none text-fg">{m.rate}</span>
              per month
            </p>
          </div>
          <ul className="mt-8 flex flex-col gap-3 text-body text-fg-muted">
            <li className="flex gap-3">
              <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-rule" />
              {m.covers}
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-rule" />
              Month-to-month, no term commitment
            </li>
          </ul>
          <p className="mt-auto pt-10 text-small text-fg-muted">
            Enrollment {m.enrollment} · Rates plus tax
          </p>
        </Reveal>
      ))}
    </ul>
  );
}
