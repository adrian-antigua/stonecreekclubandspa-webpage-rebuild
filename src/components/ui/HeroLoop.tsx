"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

const QUERY = "(prefers-reduced-motion: no-preference)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function shouldPlay() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return window.matchMedia(QUERY).matches && !saveData;
}

/**
 * Silent, self-hosted background loop (the live site's own page-header footage). The poster
 * image underneath stays visible until the video actually starts playing.
 */
export function HeroLoop({ src }: { src: string }) {
  const enabled = useSyncExternalStore(subscribe, shouldPlay, () => false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  if (!enabled) return null;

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
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onPlaying={() => setVisible(true)}
        className={cn(
          "pointer-events-none absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000",
          visible ? "opacity-100" : "opacity-0",
        )}
      />
      {visible && (
        <button
          type="button"
          onClick={toggle}
          className="eyebrow absolute bottom-8 right-14 z-10 flex items-center gap-2 text-fg/80 transition-colors hover:text-fg sm:right-20 lg:right-24"
        >
          <span aria-hidden className="text-base leading-none">
            {paused ? "▶" : "❚❚"}
          </span>
          {paused ? "Play video" : "Pause video"}
        </button>
      )}
    </>
  );
}
