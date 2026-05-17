"use client";

import React from "react";
import { useEffect, useMemo, useRef } from "react";

type Props = {
  children: React.ReactNode;
  intervalMs?: number;
};

export function SpotlightAutoCarousel({ children, intervalMs = 4200 }: Props) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const pausedUntilRef = useRef<number>(0);
  const inViewRef = useRef<boolean>(false);
  const programmaticScrollAtRef = useRef<number>(0);

  const childCount = useMemo(() => {
    return React.Children.count(children);
  }, [children]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let index = 0;
    let direction: 1 | -1 = 1;

    const getSnapPoints = () => {
      const points: number[] = [];
      const childrenEls = Array.from(scroller.children) as HTMLElement[];
      for (const el of childrenEls) points.push(el.offsetLeft);
      return points;
    };

    let snapPoints = getSnapPoints();

    const refresh = () => {
      snapPoints = getSnapPoints();
      index = Math.min(index, Math.max(0, snapPoints.length - 1));
    };

    const onUserIntent = () => {
      pausedUntilRef.current = Date.now() + 7000;
    };

    const onResize = () => refresh();

    scroller.addEventListener("touchstart", onUserIntent, { passive: true });
    scroller.addEventListener("pointerdown", onUserIntent, { passive: true });
    scroller.addEventListener("wheel", onUserIntent, { passive: true });
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.55 }
    );
    observer.observe(scroller);

    refresh();

    const tick = () => {
      if (!scrollerRef.current) return;
      if (prefersReducedMotion) return;
      if (!inViewRef.current) return;
      if (Date.now() < pausedUntilRef.current) return;
      if (snapPoints.length <= 1) return;
      if (Date.now() - programmaticScrollAtRef.current < 450) return;

      const nextIndex = index + direction;

      if (nextIndex >= snapPoints.length) {
        direction = -1;
        index = Math.max(0, snapPoints.length - 2);
      } else if (nextIndex < 0) {
        direction = 1;
        index = Math.min(snapPoints.length - 1, 1);
      } else {
        index = nextIndex;
      }

      const left = snapPoints[index] ?? 0;
      programmaticScrollAtRef.current = Date.now();
      scroller.scrollTo({ left, behavior: "smooth" });
    };

    const id = window.setInterval(tick, intervalMs);

    return () => {
      window.clearInterval(id);
      scroller.removeEventListener("touchstart", onUserIntent);
      scroller.removeEventListener("pointerdown", onUserIntent);
      scroller.removeEventListener("wheel", onUserIntent);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [childCount, intervalMs]);

  return (
    <div
      ref={scrollerRef}
      className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pr-1"
    >
      {children}
    </div>
  );
}
