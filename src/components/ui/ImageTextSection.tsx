import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { Eyebrow } from "./Eyebrow";
import { Headline } from "./Headline";
import { Reveal } from "./Reveal";

export type Tone = "stone" | "sand" | "slate" | "slate-2";

type ImageTextSectionProps = {
  eyebrow: string;
  number?: string;
  title: ReactNode;
  emphasis?: ReactNode;
  children: ReactNode;
  image: { src: string; alt: string };
  cta?: { label: string; href: string };
  /** Text on the right instead of the left. */
  reverse?: boolean;
  /** Kept for API compatibility; text always sits on a dark photo overlay. */
  tone?: Tone;
  headingLevel?: "h2" | "h3";
  /** "card" for a long, sentence-length headline. */
  headlineSize?: "section" | "card";
  id?: string;
};

/**
 * Full-bleed photograph as the section background, text over a slate gradient that is
 * darkest behind the copy. Text alternates sides with `reverse`.
 */
export function ImageTextSection({
  eyebrow,
  number,
  title,
  emphasis,
  children,
  image,
  cta,
  reverse = false,
  headingLevel = "h2",
  headlineSize = "section",
  id,
}: ImageTextSectionProps) {
  return (
    <section
      id={id}
      className="tone-slate relative isolate flex min-h-[88svh] scroll-mt-20 items-end overflow-hidden lg:items-center"
    >
      <Image src={image.src} alt={image.alt} fill sizes="100vw" className="-z-20 object-cover" />
      {/* Mobile: darken from the bottom, where the text sits. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(31_44_54/0.95)_0%,rgb(31_44_54/0.85)_55%,rgb(31_44_54/0.6)_100%)] lg:hidden"
      />
      {/* Desktop: darken the side the text is on. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 hidden lg:block",
          reverse
            ? "bg-[linear-gradient(to_left,rgb(31_44_54/0.92)_0%,rgb(31_44_54/0.86)_38%,rgb(31_44_54/0.4)_62%,rgb(31_44_54/0.08)_100%)]"
            : "bg-[linear-gradient(to_right,rgb(31_44_54/0.92)_0%,rgb(31_44_54/0.86)_38%,rgb(31_44_54/0.4)_62%,rgb(31_44_54/0.08)_100%)]",
        )}
      />
      <div className="container-site w-full pb-20 pt-48 lg:py-32">
        <Reveal className={cn("flex max-w-xl flex-col", reverse && "lg:ml-auto")}>
          <Eyebrow number={number} rule>
            {eyebrow}
          </Eyebrow>
          <Headline as={headingLevel} size={headlineSize} emphasis={emphasis} className="mt-6">
            {title}
          </Headline>
          <div className="mt-7 flex flex-col gap-4 text-body text-pretty text-fg/85">{children}</div>
          {cta && (
            <div className="mt-9">
              <Button variant="outline" href={cta.href}>
                {cta.label}
              </Button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
