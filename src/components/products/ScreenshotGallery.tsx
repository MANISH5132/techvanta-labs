"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { ProductScreenshot } from "@/data/product-pages";

export function ScreenshotGallery({ title, screenshots }: { title: string; screenshots: ProductScreenshot[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = openIndex === null ? null : screenshots[openIndex];

  useEffect(() => {
    if (openIndex === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") setOpenIndex((index) => (index === null ? index : (index + 1) % screenshots.length));
      if (event.key === "ArrowLeft")
        setOpenIndex((index) => (index === null ? index : (index - 1 + screenshots.length) % screenshots.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, screenshots.length]);

  const [first, ...rest] = screenshots;
  if (!first) return null;

  const tile = (shot: ProductScreenshot, index: number, sizes: string) => (
    <figure key={shot.src} className="group">
      <button
        type="button"
        onClick={() => setOpenIndex(index)}
        className="block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(37,99,235,0.12)]"
        aria-label={`Enlarge screenshot: ${shot.caption}`}
      >
        <Image
          src={shot.src}
          alt={`${title} — ${shot.caption}`}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          className="h-auto w-full"
        />
      </button>
      <figcaption className="mt-2 text-sm text-slate-600">{shot.caption}</figcaption>
    </figure>
  );

  return (
    <>
      {screenshots.length <= 2 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {screenshots.map((shot, index) => tile(shot, index, "(max-width: 768px) 100vw, 600px"))}
        </div>
      ) : (
        <div className="grid gap-6">
          {tile(first, 0, "(max-width: 1024px) 100vw, 1100px")}
          {rest.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((shot, index) => tile(shot, index + 1, "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"))}
            </div>
          ) : null}
        </div>
      )}

      {open ? (
        <div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={open.caption}
          onClick={() => setOpenIndex(null)}
        >
          <Image
            src={open.src}
            alt={`${title} — ${open.caption}`}
            width={open.width}
            height={open.height}
            sizes="100vw"
            className="h-auto max-h-[82vh] w-auto max-w-full rounded-xl shadow-2xl"
          />
          <p className="mt-4 text-sm text-white/85">
            {open.caption} · {(openIndex ?? 0) + 1} / {screenshots.length}
          </p>
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            className="mt-3 rounded-full border border-white/30 px-4 py-1.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Close
          </button>
        </div>
      ) : null}
    </>
  );
}
