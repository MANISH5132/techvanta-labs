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
  const [wide, setWide] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const chapter = chapters[chapterIndex]!;
  const step = chapter.steps[stepIndex]!;
  const sizes = chapters.map((c) => c.steps.length);
  const playing = !userStopped && inView && !reduced && wide && !hovered && !lightbox;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wq = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      setReduced(mq.matches);
      setWide(wq.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    wq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      wq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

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

  const swipe = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  function onPointerDown(event: React.PointerEvent) {
    swipe.current = { x: event.clientX, y: event.clientY };
    swiped.current = false;
  }

  function onPointerUp(event: React.PointerEvent) {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swiped.current = true;
      stop();
      goStep(stepIndex + (dx < 0 ? 1 : -1));
    }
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
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-wrap"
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
              className={`min-h-11 rounded-xl border px-3 py-2 text-left text-sm leading-tight lg:rounded-full lg:px-4 lg:py-2.5 lg:text-center lg:whitespace-nowrap font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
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

      <p className="mt-4 text-[15px] leading-6 text-slate-700 lg:hidden">{chapter.intro}</p>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-6 lg:mt-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        {/* Image (first on mobile, right on desktop) */}
        <div className="order-1 min-w-0 lg:order-2">
          <div className="flex items-center justify-center lg:min-h-[440px] lg:rounded-3xl lg:bg-gradient-to-br lg:from-blue-100/80 lg:via-slate-100 lg:to-indigo-100/70 lg:p-8">
            <figure
              className="w-full overflow-hidden rounded-xl border border-slate-300/70 bg-white shadow-md lg:shadow-[0_24px_60px_-12px_rgba(15,23,42,0.35)]"
              style={{ maxWidth: Math.min(image.width, 1000) }}
            >
              <div className="hidden h-9 items-center gap-2 border-b border-slate-200 bg-slate-100 pl-3 pr-0 text-xs text-slate-600">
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
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (swipe.current = null)}
                onClick={() => {
                  if (swiped.current) {
                    swiped.current = false;
                    return;
                  }
                  stop();
                  setLightbox(true);
                }}
                style={{ touchAction: "pan-y" }}
                className="group relative block w-full cursor-zoom-in bg-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
                aria-label={`Enlarge screenshot: ${step.title}`}
              >
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes={small ? `(max-width: 1024px) 100vw, ${image.width}px` : "(max-width: 1024px) 100vw, 700px"}
                  priority={chapterIndex === 0 && stepIndex === 0}
                  className="h-auto w-full"
                />
                <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">
                  Zoom
                </span>
              </button>
            </figure>
          </div>
          <div className="mt-4 lg:hidden" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Step {stepIndex + 1} of {chapter.steps.length}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-slate-900">{step.title}</h3>
            <p className="mt-1 text-[15px] leading-6 text-slate-600">{step.text}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  stop();
                  goStep(stepIndex - 1);
                }}
                className="min-h-12 rounded-xl border border-slate-300 bg-white text-base font-semibold text-slate-800 active:bg-slate-100"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => {
                  stop();
                  goStep(stepIndex + 1);
                }}
                className="min-h-12 rounded-xl bg-blue-700 text-base font-semibold text-white active:bg-blue-800"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="order-2 hidden min-w-0 lg:order-1 lg:block">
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
                className="mt-4 space-y-2"
              >
                {c.steps.map((s, si) => {
                  const active = ci === chapterIndex && si === stepIndex;
                  return (
                    <button
                      key={s.image.src}
                                            type="button"
                      aria-current={active ? "step" : undefined}
                      onClick={() => {
                        stop();
                        goStep(si);
                      }}
                      className={`relative flex w-full gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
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
            {!reduced && wide ? (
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
        className="m-auto max-h-[100dvh] w-full max-w-none overflow-y-auto bg-transparent p-0 backdrop:bg-slate-950/85 backdrop:backdrop-blur-sm"
      >
        {lightbox ? (
          <div className="flex min-h-[100dvh] flex-col items-center justify-center p-2 sm:p-4" onClick={(e) => e.target === e.currentTarget && setLightbox(false)}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="100vw"
              className="h-auto w-full rounded-lg shadow-2xl sm:max-h-[76vh] sm:w-auto sm:max-w-full sm:rounded-xl"
            />
            <p className="mt-4 text-center text-sm text-white/90">
              {step.title} · {stepIndex + 1} / {chapter.steps.length}
            </p>
            <p className="mt-1 text-center text-xs text-white/60 sm:hidden">Pinch to zoom, drag to scroll</p>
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
