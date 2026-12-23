"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type ReelVideoProps = {
  src: string;
  poster: { src: string; alt: string };
  /** Describes what the footage shows, for screen readers. */
  label: string;
  className?: string;
};

/**
 * A silent, looping vertical reel (9:16). The poster photo is the first paint; the video's
 * source is attached only when the reel scrolls near the viewport, and never when the visitor
 * prefers reduced motion or has Save-Data on. A visible button pauses and resumes it.
 */
export function ReelVideo({ src, poster, label, className }: ReelVideoProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const v = videoRef.current;
    if (!wrap || !v) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (v.src) v.pause();
          return;
        }
        if (!v.src) {
          v.src = src;
          setEnabled(true);
        }
        if (v.dataset.userPaused !== "true") void v.play().catch(() => setPlaying(false));
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(wrap);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [src]);

  function toggle() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.dataset.userPaused = "false";
      void v.play();
    } else {
      v.dataset.userPaused = "true";
      v.pause();
    }
  }

  return (
    <div ref={wrapRef} className={cn("relative aspect-[9/16] overflow-hidden bg-surface", className)}>
      <Image src={poster.src} alt={poster.alt} fill sizes="(min-width: 1024px) 26vw, 80vw" className="object-cover" />
      <video
        ref={videoRef}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={cn(
          "absolute inset-0 size-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0",
        )}
      />
      {enabled && (
        <button
          type="button"
          onClick={toggle}
          className="eyebrow absolute bottom-4 left-4 flex items-center gap-2 bg-slate-950/55 px-3 py-2 text-stone-50 backdrop-blur-sm transition-colors hover:bg-slate-950/75"
        >
          <span aria-hidden className="text-base leading-none">
            {playing ? "❚❚" : "▶"}
          </span>
          {playing ? "Pause video" : "Play video"}
        </button>
      )}
    </div>
  );
}
