"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type FilmBlockProps = {
  /** YouTube video ID. */
  id: string;
  /** Accessible title for the video. */
  title: string;
  poster: { src: string; alt: string };
  /** Label under the play button. */
  label?: string;
  className?: string;
};

/** A photograph with a round "Play the film" button that opens the video in a dialog. */
export function FilmBlock({ id, title, poster, label = "Play the film", className }: FilmBlockProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  return (
    <div className={className}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="tone-slate group zoom-img relative block aspect-[4/5] w-full overflow-hidden sm:aspect-video"
        aria-label={`${label}: ${title}`}
      >
        <Image src={poster.src} alt={poster.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        <span aria-hidden className="absolute inset-0 bg-slate-950/45 transition-colors duration-700 group-hover:bg-slate-950/30" />
        <span aria-hidden className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-fg">
          <span className="flex size-20 items-center justify-center rounded-full border border-fg/60 backdrop-blur-sm transition-all duration-700 group-hover:scale-110 group-hover:border-fg sm:size-24">
            <svg viewBox="0 0 24 24" className="ml-1 size-7 fill-current" aria-hidden>
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
          <span className="eyebrow">{label}</span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label={title}
        className="tone-slate m-auto w-[min(92vw,1200px,calc((100svh-7rem)*16/9))] max-w-none bg-transparent p-0 backdrop:bg-slate-950/90"
      >
        <div className="flex justify-end pb-3">
          <button type="button" onClick={close} className="eyebrow flex items-center gap-3 p-2 text-fg">
            Close <span aria-hidden className="text-lg leading-none">✕</span>
          </button>
        </div>
        <div className="relative aspect-video w-full bg-slate-950">
          {open && (
            <iframe
              className="absolute inset-0 size-full"
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
