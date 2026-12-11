import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: ReactNode;
  /** Two-digit section number shown before the rule, e.g. "01". */
  number?: string;
  /** Short hairline between the number and the label. On by default when numbered. */
  rule?: boolean;
  as?: "p" | "span" | "div" | "h2" | "h3";
  className?: string;
};

/** Tracked uppercase label: `01 ——— Label`. Reads its colors from the section tone. */
export function Eyebrow({ children, number, rule, as: Tag = "p", className }: EyebrowProps) {
  const showRule = rule ?? Boolean(number);
  return (
    <Tag className={cn("eyebrow flex items-center gap-4 text-fg-muted", className)}>
      {number && <span className="tabular-nums text-fg">{number}</span>}
      {showRule && <span aria-hidden className="h-px w-10 shrink-0 bg-rule" />}
      <span>{children}</span>
    </Tag>
  );
}
