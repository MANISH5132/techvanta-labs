"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { TourChapter } from "@/data/product-pages";
import { nextPosition, tabKeyTarget, wrapIndex } from "@/lib/tour";

const STEP_MS = 6000;

export function ProductTour({ appName, chapters }: { appName: string; chapters: TourChapter[] }) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [userStopped, setUserStopped] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [lightbox, setLightbox] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touching = useRef(false);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const chapter = chapters[chapterIndex]!;
  const step = chapter.steps[stepIndex]!;
  const sizes = chapters.map((c) => c.steps.length);
  const playing = !userStopped && inView && !reduced && !hovered && !lightbox;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Keep the active card visible in the swipe row (without scrolling the page).
  useEffect(() => {
    if (touching.current) return;
    const card = cardRefs.current[stepIndex];
    const row = card?.parentElement;
    if (!card || !row || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
  }, [chapterIndex, stepIndex, reduced]);

  // Native <dialog> gives a focus trap, Esc handling and focus restore.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightbox && !dialog.open) dialog.showModal();
    if (!lightbox && dialog.open) dialog.close();
  }, [lightbox]);

  const stop = useCallback(() => setUserStopped(true), []);

  function goChapter(index: number, focus = false) {
    setChapterIndex(index);
    setStepIndex(0);
    stop();
    if (focus) tabRefs.current[index]?.focus();
  }

  function goStep(index: number) {
    setStepIndex(wrapIndex(index, chapter.steps.length));
  }

  function advance() {
    const next = nextPosition(sizes, chapterIndex, stepIndex);
    setChapterIndex(next.chapter);
    setStepIndex(next.step);
  }

  function onTabKey(event: React.KeyboardEvent, index: number) {
    const target = tabKeyTarget(event.key, index, chapters.length);
    if (target === null) return;
    event.preventDefault();
    goChapter(target, true);
  }

  function onRowScroll(event: React.UIEvent<HTMLDivElement>) {
    if (!touching.current) return;
    const row = event.currentTarget;
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const center = row.scrollLeft + row.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      cardRefs.current.forEach((card, i) => {
        if (!card || i >= chapter.steps.length) return;
        const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      setStepIndex(best);
    }, 80);
  }

  const image = step.image;
  const small = image.width < 700;

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      {/* Chapter tabs */}
      <div
        role="tablist"
        aria-label={`${appName} guided tour chapters`}
        className="tour-scroll -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {chapters.map((c, i) => {
          const active = i === chapterIndex;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tour-tab-${c.id}`}
              aria-selected={active}
              aria-controls={`tour-panel-${c.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => goChapter(i)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                active
                  ? "border-blue-700 bg-blue-700 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:text-blue-700"
              }`}
            >
              <span className={`mr-1.5 ${active ? "text-blue-200" : "text-slate-400"}`}>{i + 1}</span>
              {c.title}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        {/* Image (first on mobile, right on desktop) */}
        <div className="order-1 lg:order-2">
          <div className="flex min-h-[260px] items-center justify-center rounded-3xl bg-gradient-to-br from-blue-100/80 via-slate-100 to-indigo-100/70 p-4 sm:p-8 lg:min-h-[440px]">
            <figure
              className="w-full overflow-hidden rounded-xl border border-slate-300/70 bg-white shadow-[0_24px_60px_-12px_rgba(15,23,42,0.35)]"
              style={{ maxWidth: Math.max(image.width, 360) > 1000 ? 1000 : Math.max(image.width, 320) }}
            >
              <div className="flex h-9 items-center gap-2 border-b border-slate-200 bg-slate-100 pl-3 pr-0 text-xs text-slate-600">
                <span className="grid h-4 w-4 place-items-center rounded-[4px] bg-blue-600 text-[9px] font-bold text-white" aria-hidden>
                  M
                </span>
                <span className="truncate font-medium">{appName}</span>
                <span className="ml-auto flex h-full items-center" aria-hidden>
                  <span className="grid h-full w-10 place-items-center text-slate-500">&#8211;</span>
                  <span className="grid h-full w-10 place-items-center text-[10px] text-slate-500">&#9633;</span>
                  <span className="grid h-full w-10 place-items-center text-slate-500">&#215;</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  stop();
                  setLightbox(true);
                }}
                className="group relative block w-full cursor-zoom-in bg-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
                aria-label={`Enlarge screenshot: ${step.title}`}
              >
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes={small ? `${image.width}px` : "(max-width: 1024px) 92vw, 700px"}
                  priority={chapterIndex === 0 && stepIndex === 0}
                  className="h-auto w-full"
                />
                <span className="pointer-events-none absolute right-2 bottom-2 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">
                  Zoom
                </span>
              </button>
            </figure>
          </div>
          <p className="mt-3 text-center text-sm text-slate-600 lg:hidden" aria-hidden>
            {step.title}
          </p>
        </div>

        {/* Steps */}
        <div className="order-2 lg:order-1">
          {chapters.map((c, ci) => (
            <div
              key={c.id}
              role="tabpanel"
              id={`tour-panel-${c.id}`}
              aria-labelledby={`tour-tab-${c.id}`}
              hidden={ci !== chapterIndex}
            >
              <p className="text-base leading-7 text-slate-700">{c.intro}</p>
              <div
                onScroll={ci === chapterIndex ? onRowScroll : undefined}
                onTouchStart={() => {
                  touching.current = true;
                  stop();
                }}
                onTouchEnd={() => {
                  setTimeout(() => {
                    touching.current = false;
                  }, 400);
                }}
                className="tour-scroll -mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:mx-0 lg:block lg:space-y-2 lg:overflow-visible lg:px-0"
              >
                {c.steps.map((s, si) => {
                  const active = ci === chapterIndex && si === stepIndex;
                  return (
                    <button
                      key={s.image.src}
                      ref={(el) => {
                        if (ci === chapterIndex) cardRefs.current[si] = el;
                      }}
                      type="button"
                      aria-current={active ? "step" : undefined}
                      onClick={() => {
                        stop();
                        goStep(si);
                      }}
                      className={`relative flex w-[82%] shrink-0 snap-center gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-[60%] lg:w-full ${
                        active
                          ? "border-blue-300 bg-white shadow-[0_10px_30px_rgba(37,99,235,0.14)]"
                          : "border-slate-200 bg-white/60 hover:border-blue-200 hover:bg-white"
                      }`}
                    >
                      <span
                        className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold ${
                          active ? "bg-blue-700 text-white" : "bg-slate-200 text-slate-600"
                        }`}
                        aria-hidden
                      >
                        {si + 1}
                      </span>
                      <span className="min-w-0">
                        <span className={`block text-[15px] font-semibold ${active ? "text-slate-900" : "text-slate-800"}`}>{s.title}</span>
                        <span className="mt-1 block text-sm leading-6 text-slate-600">{s.text}</span>
                      </span>
                      {active && ci === chapterIndex ? (
                        <span className="absolute inset-x-0 bottom-0 h-1 bg-blue-100" aria-hidden>
                          <span
                            key={`${chapterIndex}-${stepIndex}-${playing}`}
                            className="block h-full origin-left bg-blue-600"
                            style={
                              userStopped || reduced
                                ? { transform: "scaleX(1)", opacity: 0 }
                                : {
                                    animation: `tour-progress ${STEP_MS}ms linear forwards`,
                                    animationPlayState: playing ? "running" : "paused",
                                  }
                            }
                            onAnimationEnd={playing ? advance : undefined}
                          />
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Dots + controls */}
          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 lg:hidden" role="group" aria-label="Choose a step">
              {chapter.steps.map((s, si) => (
                <button
                  key={s.image.src}
                  type="button"
                  aria-label={`Step ${si + 1}: ${s.title}`}
                  aria-current={si === stepIndex ? "step" : undefined}
                  onClick={() => {
                    stop();
                    goStep(si);
                  }}
                  className="grid h-8 w-6 place-items-center"
                >
                  <span className={`block h-2 rounded-full transition-all ${si === stepIndex ? "w-5 bg-blue-700" : "w-2 bg-slate-300"}`} />
                </button>
              ))}
            </div>
            {!reduced ? (
              <button
                type="button"
                onClick={() => setUserStopped((v) => !v)}
                className="ml-auto min-h-10 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:border-blue-200 hover:text-blue-700"
              >
                {userStopped ? "Play tour" : "Pause tour"}
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label={step.title}
        onClose={() => setLightbox(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setLightbox(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goStep(stepIndex + 1);
          if (e.key === "ArrowLeft") goStep(stepIndex - 1);
        }}
        className="m-auto max-h-[100dvh] w-full max-w-none bg-transparent p-0 backdrop:bg-slate-950/85 backdrop:backdrop-blur-sm"
      >
        {lightbox ? (
          <div className="flex min-h-[100dvh] flex-col items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && setLightbox(false)}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="100vw"
              className="h-auto max-h-[76vh] w-auto max-w-full rounded-xl shadow-2xl"
            />
            <p className="mt-4 text-center text-sm text-white/90">
              {step.title} · {stepIndex + 1} / {chapter.steps.length}
            </p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => goStep(stepIndex - 1)} className="min-h-10 rounded-full border border-white/30 px-4 text-sm font-semibold text-white hover:bg-white/10">
                Previous
              </button>
              <button type="button" onClick={() => goStep(stepIndex + 1)} className="min-h-10 rounded-full border border-white/30 px-4 text-sm font-semibold text-white hover:bg-white/10">
                Next
              </button>
              <button type="button" autoFocus onClick={() => setLightbox(false)} className="min-h-10 rounded-full bg-white px-4 text-sm font-semibold text-slate-900">
                Close
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
