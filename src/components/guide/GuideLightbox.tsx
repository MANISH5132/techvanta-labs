"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { SizedImage } from "@/lib/user-guide";
import { wrapIndex } from "@/lib/tour";

/** One zoom window for every picture of the guide. Pictures open it through a data-zoom="<index>" button. */
export function GuideLightbox({ images }: { images: SizedImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-zoom]");
      if (!target) return;
      const value = Number(target.dataset.zoom);
      if (Number.isInteger(value) && value >= 0 && value < images.length) setIndex(value);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [images.length]);

  // Native <dialog>: focus trap, Esc to close and focus goes back to the picture.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  const go = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : wrapIndex(i + delta, images.length))),
    [images.length],
  );

  const image = index === null ? null : images[index];

  return (
    <dialog
      ref={dialogRef}
      aria-label="Enlarged picture"
      onClose={() => setIndex(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) setIndex(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="m-auto max-h-[100dvh] w-full max-w-none overflow-y-auto bg-transparent p-0 backdrop:bg-slate-950/85 backdrop:backdrop-blur-sm"
    >
      {image ? (
        <div className="flex min-h-[100dvh] flex-col items-center justify-center p-2 sm:p-4" onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="100vw"
            className="h-auto w-full rounded-lg bg-white shadow-2xl sm:max-h-[76vh] sm:w-auto sm:max-w-full sm:rounded-xl"
            style={{ maxWidth: image.width * 1.5 }}
          />
          <p className="mt-4 max-w-3xl text-center text-sm text-white/90">
            {image.alt} · {(index ?? 0) + 1} / {images.length}
          </p>
          <p className="mt-1 text-center text-xs text-white/60 sm:hidden">Pinch to zoom, drag to scroll</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => go(-1)} className="min-h-10 rounded-full border border-white/30 px-4 text-sm font-semibold text-white hover:bg-white/10">
              Previous
            </button>
            <button type="button" onClick={() => go(1)} className="min-h-10 rounded-full border border-white/30 px-4 text-sm font-semibold text-white hover:bg-white/10">
              Next
            </button>
            <button type="button" autoFocus onClick={() => setIndex(null)} className="min-h-10 rounded-full bg-white px-4 text-sm font-semibold text-slate-900">
              Close
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
