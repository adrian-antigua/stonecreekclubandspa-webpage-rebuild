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
  /** Image on the right instead of the left. */
  reverse?: boolean;
  tone?: Tone;
  headingLevel?: "h2" | "h3";
  id?: string;
};

export function ImageTextSection({
  eyebrow,
  number,
  title,
  emphasis,
  children,
  image,
  cta,
  reverse = false,
  tone = "stone",
  headingLevel = "h2",
  id,
}: ImageTextSectionProps) {
  return (
    <section id={id} className={cn(`tone-${tone}`, "section-y scroll-mt-20")}>
      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal
          className={cn(
            "zoom-img relative aspect-[4/5] overflow-hidden sm:aspect-[3/2] lg:col-span-7 lg:aspect-[4/5] xl:aspect-[6/5]",
            reverse && "lg:order-2",
          )}
        >
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={120} className={cn("flex flex-col lg:col-span-5", reverse ? "lg:order-1 lg:pr-6" : "lg:pl-6")}>
          <Eyebrow number={number} rule>
            {eyebrow}
          </Eyebrow>
          <Headline as={headingLevel} emphasis={emphasis} className="mt-6">
            {title}
          </Headline>
          <div className="mt-7 flex flex-col gap-4 text-body text-pretty text-fg-muted">{children}</div>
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
