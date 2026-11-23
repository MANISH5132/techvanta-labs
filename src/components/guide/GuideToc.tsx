"use client";

import { useEffect, useState } from "react";

import { activeChapterId, type TocChapter } from "@/lib/user-guide";

const OFFSET = 200; // a little below the sticky header, so a chapter counts as current as soon as you jump to it

function useActiveChapter(chapters: TocChapter[]) {
  const [active, setActive] = useState(chapters[0]?.id ?? "");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const tops = chapters
        .map((chapter) => {
          const el = document.getElementById(chapter.id);
          return el ? { id: chapter.id, top: el.getBoundingClientRect().top } : null;
        })
        .filter((entry): entry is { id: string; top: number } => entry !== null);
      const id = activeChapterId(tops, OFFSET);
      if (id) setActive(id);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [chapters]);
  return active;
}

function TocList({ chapters, active, onPick }: { chapters: TocChapter[]; active: string; onPick?: () => void }) {
  return (
    <ol className="space-y-0.5">
      {chapters.map((chapter) => {
        const current = chapter.id === active;
        return (
          <li key={chapter.id}>
            <a
              href={`#${chapter.id}`}
              onClick={onPick}
              aria-current={current ? "location" : undefined}
              className={`flex min-h-10 items-start gap-2 rounded-lg px-2.5 py-2 text-[15px] leading-5 no-underline transition-colors ${
                current ? "bg-blue-50 font-semibold text-blue-800" : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              <span className={`mt-px w-5 shrink-0 text-right text-sm ${current ? "text-blue-700" : "text-slate-400"}`}>{chapter.number}</span>
              <span>{chapter.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/** Contents list: sticky on the side on wide screens, a collapsible bar under the header on phones. */
export function GuideToc({ chapters }: { chapters: TocChapter[] }) {
  const active = useActiveChapter(chapters);
  const [open, setOpen] = useState(false);
  const current = chapters.find((c) => c.id === active);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Phones and tablets */}
      <div className="sticky top-[72px] z-40 -mx-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="guide-toc-mobile"
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-12 w-full items-center justify-between gap-3 text-left text-[15px] font-semibold text-slate-900"
        >
          <span className="min-w-0 truncate">
            <span className="text-slate-500">Contents: </span>
            {current ? `${current.number}. ${current.title}` : "Choose a chapter"}
          </span>
          <span aria-hidden="true" className={`shrink-0 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`}>
            ▾
          </span>
        </button>
        {open ? (
          <nav id="guide-toc-mobile" aria-label="User guide contents" className="max-h-[65vh] overflow-y-auto pb-3">
            <TocList chapters={chapters} active={active} onPick={() => setOpen(false)} />
          </nav>
        ) : null}
      </div>

      {/* Wide screens */}
      <nav aria-label="User guide contents" className="sticky top-24 hidden max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 lg:block">
        <p className="px-2.5 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contents</p>
        <TocList chapters={chapters} active={active} />
      </nav>
    </>
  );
}
