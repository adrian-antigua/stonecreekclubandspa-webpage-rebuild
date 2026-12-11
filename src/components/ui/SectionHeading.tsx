import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";
import { Headline } from "./Headline";

type SectionHeadingProps = {
  eyebrow?: string;
  /** Two-digit section number, e.g. "02". */
  number?: string;
  title: ReactNode;
  /** Closing phrase of the title, set in italic. */
  emphasis?: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  number,
  title,
  emphasis,
  intro,
  align = "left",
  as = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("flex flex-col gap-6", centered ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl", className)}>
      {eyebrow && (
        <Eyebrow number={number} rule={!centered || Boolean(number)}>
          {eyebrow}
        </Eyebrow>
      )}
      <Headline as={as} emphasis={emphasis} id={id}>
        {title}
      </Headline>
      {intro && <div className="max-w-2xl text-body-lg text-pretty text-fg-muted">{intro}</div>}
    </div>
  );
}
