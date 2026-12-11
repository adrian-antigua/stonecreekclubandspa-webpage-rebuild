import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type HeadlineProps = {
  /** The plain opening line. */
  children: ReactNode;
  /** The closing phrase, set off in italic in the tone's emphasis color. */
  emphasis?: ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  size?: "hero" | "page" | "section" | "card";
  id?: string;
  className?: string;
};

const sizes = {
  hero: "text-display-xl font-light",
  page: "text-display-lg font-light",
  section: "text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] font-normal",
  card: "text-[1.875rem] sm:text-[2.375rem] leading-[1.1] font-normal",
};

/** Peak-style headline: "Where tennis *thrives.*" */
export function Headline({ children, emphasis, as: Tag = "h2", size = "section", id, className }: HeadlineProps) {
  return (
    <Tag id={id} className={cn("font-display text-balance text-fg", sizes[size], className)}>
      {children}
      {emphasis && (
        <>
          {" "}
          <em className="headline-em">{emphasis}</em>
        </>
      )}
    </Tag>
  );
}
