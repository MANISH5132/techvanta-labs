"use client";

import { useEffect } from "react";

function flashTarget(targetId: string, options?: { scroll?: boolean }) {
  if (!targetId) return;

  const target = document.getElementById(targetId);
  if (!target) return;

  if (options?.scroll) {
    // Next.js route transitions can apply their own scroll restoration.
    // Delay slightly to ensure our scroll wins.
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  }

  const article = target.querySelector("article");
  if (!article) return;

  article.classList.remove("flash-highlight");
  // Force reflow so the animation re-triggers even if the same hash is clicked.
  void article.offsetWidth;
  article.classList.add("flash-highlight");

  window.setTimeout(() => {
    article.classList.remove("flash-highlight");
  }, 1800);
}

export function triggerFlash(targetId: string, options?: { scroll?: boolean }) {
  flashTarget(targetId, options);
}

export function HashFlash() {
  useEffect(() => {
    const run = () => flashTarget(window.location.hash.replace("#", ""));

    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, []);

  return null;
}

export function TargetFlash({ targetId, scroll }: { targetId?: string; scroll?: boolean }) {
  useEffect(() => {
    const resolvedTargetId =
      targetId ??
      new URLSearchParams(window.location.search).get("highlight") ??
      undefined;

    if (!resolvedTargetId) return;
    flashTarget(resolvedTargetId, { scroll });
  }, [targetId, scroll]);

  return null;
}
