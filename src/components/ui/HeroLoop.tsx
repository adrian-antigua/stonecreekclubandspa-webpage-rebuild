"use client";

import { useEffect, useRef, useState } from "react";

type HeroLoopProps = {
  src: string;
  /** Shown until the first frame decodes, so first paint is never blank. */
  poster?: string;
  /** 1 = normal speed. Default plays the footage slower, for a calmer hero. */
  playbackRate?: number;
};

/**
 * Silent, self-hosted background loop (the live site's own header footage). The hero photo
 * underneath is the first paint; the video's source is attached only after the page has
 * loaded and the browser is idle, so it never competes with the photo, fonts or scripts.
 * Not loaded at all when the visitor prefers reduced motion or has Save-Data on.
 */
export function HeroLoop({ src, poster, playbackRate = 0.6 }: HeroLoopProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const applyRate = () => {
    const v = ref.current;
    if (!v) return;
    v.defaultPlaybackRate = playbackRate;
    v.playbackRate = playbackRate;
  };

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (saveData || reduce) return;

    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      v.src = src;
      applyRate();
      void v.play().catch(() => setPaused(true));
    };
    const whenIdle = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(start, { timeout: 2000 });
      else timer = setTimeout(start, 200);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      window.removeEventListener("load", whenIdle);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timer) clearTimeout(timer);
      v.pause();
      v.removeAttribute("src");
      v.load();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useEffect(applyRate, [playbackRate]);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  return (
    <>
      <video
        ref={ref}
        aria-hidden
        tabIndex={-1}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        data-rate={playbackRate}
        onLoadedMetadata={applyRate}
        onPlay={applyRate}
        className="hero-loop pointer-events-none absolute inset-0 -z-20 size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        className="hero-loop eyebrow absolute bottom-8 right-14 z-10 flex items-center gap-2 text-fg/80 transition-colors hover:text-fg sm:right-20 lg:right-24"
      >
        <span aria-hidden className="text-base leading-none">
          {paused ? "▶" : "❚❚"}
        </span>
        {paused ? "Play video" : "Pause video"}
      </button>
    </>
  );
}
