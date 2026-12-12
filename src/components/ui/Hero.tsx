import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { Headline } from "./Headline";
import { HeroLoop } from "./HeroLoop";
import { HeroVideo } from "./HeroVideo";

type HeroProps = {
  title: ReactNode;
  /** Closing phrase of the headline, set in italic. */
  emphasis?: ReactNode;
  /** Short line under the headline. */
  subtitle?: ReactNode;
  /** Small tracked label above the headline. */
  eyebrow?: ReactNode;
  poster: { src: string; alt: string };
  /** YouTube ID for a muted background loop; the poster shows until it plays. */
  videoId?: string;
  videoTitle?: string;
  /** Self-hosted silent loop (e.g. /videos/site-spa-header-loop.mp4). Used when no videoId is given. */
  videoSrc?: string;
  /** Playback speed for the videoSrc loop (default 0.6 in HeroLoop). */
  videoRate?: number;
  cta?: { label: string; href: string };
  /** Secondary text link, e.g. "Watch the film". */
  secondary?: { label: string; href: string };
  /** Anchor the scroll cue points to. */
  scrollTo?: string;
  /** "full" fills the viewport (home); "page" is a shorter hero for inner pages. */
  size?: "full" | "page";
};

/**
 * Full-bleed hero, content anchored bottom-left. Marks itself [data-nav-hero] so the
 * nav starts transparent.
 */
export function Hero({
  title,
  emphasis,
  subtitle,
  eyebrow,
  poster,
  videoId,
  videoTitle,
  videoSrc,
  videoRate,
  cta,
  secondary,
  scrollTo,
  size = "full",
}: HeroProps) {
  return (
    <section
      data-nav-hero
      className={cn(
        "tone-slate relative isolate flex items-end overflow-hidden",
        size === "full" ? "min-h-[100svh]" : "min-h-[78svh] md:min-h-[84svh]",
      )}
    >
      <Image src={poster.src} alt={poster.alt} fill preload sizes="100vw" className="animate-slow-zoom -z-20 object-cover" />
      {videoId ? (
        <HeroVideo id={videoId} title={videoTitle ?? "Background video"} />
      ) : (
        videoSrc && (
          <HeroLoop src={videoSrc} playbackRate={videoRate} />
        )
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/45"
      />
      {/* Extra shade behind the left-aligned text so it keeps AA contrast over bright frames. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/45 via-slate-950/20 to-transparent"
      />
      <div className="container-site relative pb-24 pt-40 md:pb-28">
        <div className="flex max-w-5xl flex-col">
          {eyebrow && (
            <p className="eyebrow mb-6 flex items-center gap-4 text-fg sm:mb-8">
              <span aria-hidden className="h-px w-10 bg-rule" />
              {eyebrow}
            </p>
          )}
          <Headline as="h1" size={size === "full" ? "hero" : "page"} emphasis={emphasis}>
            {title}
          </Headline>
          {subtitle && (
            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-fg/80 sm:text-[1.1875rem]">{subtitle}</p>
          )}
          {(cta || secondary) && (
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
              {cta && (
                <Button href={cta.href} size="lg">
                  {cta.label}
                </Button>
              )}
              {secondary && (
                <Button href={secondary.href} variant="text">
                  {secondary.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
      {scrollTo && (
        <a
          href={scrollTo}
          className="absolute bottom-0 right-5 flex flex-col items-center gap-3 pb-0 sm:right-8 lg:right-12"
          aria-label="Scroll to content"
        >
          <span className="eyebrow text-fg/70 [writing-mode:vertical-rl]">Scroll</span>
          <span aria-hidden className="block h-16 w-px overflow-hidden bg-fg/20">
            <span className="animate-scroll-cue block h-full w-full bg-fg" />
          </span>
        </a>
      )}
    </section>
  );
}
