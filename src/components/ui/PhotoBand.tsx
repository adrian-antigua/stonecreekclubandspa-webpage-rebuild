import Image from "next/image";
import type { ReactNode } from "react";
import { Button } from "./Button";
import { Eyebrow } from "./Eyebrow";
import { Headline } from "./Headline";

type PhotoBandProps = {
  image: { src: string; alt: string };
  eyebrow?: string;
  title?: ReactNode;
  emphasis?: ReactNode;
  children?: ReactNode;
  cta?: { label: string; href: string };
  /** Shorter band for a pure photo pause between sections. */
  short?: boolean;
};

/** Full-bleed photograph with text anchored bottom-left over a soft slate gradient. */
export function PhotoBand({ image, eyebrow, title, emphasis, children, cta, short = false }: PhotoBandProps) {
  const hasText = Boolean(title || eyebrow);
  return (
    <section
      className={`tone-slate relative isolate flex items-end overflow-hidden ${short ? "min-h-[60svh]" : "min-h-[88svh]"}`}
    >
      <Image src={image.src} alt={image.alt} fill sizes="100vw" className="-z-20 object-cover" />
      {hasText && (
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />
      )}
      {hasText && (
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/40 via-slate-950/15 to-transparent" />
      )}
      {hasText && (
        <div className="container-site pb-20 pt-40 md:pb-24">
          <div className="max-w-3xl">
            {eyebrow && <Eyebrow rule>{eyebrow}</Eyebrow>}
            {title && (
              <Headline emphasis={emphasis} className="mt-6">
                {title}
              </Headline>
            )}
            {children && <div className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-fg/80 sm:text-[1.1875rem]">{children}</div>}
            {cta && (
              <div className="mt-9">
                <Button variant="outline" href={cta.href}>
                  {cta.label}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
