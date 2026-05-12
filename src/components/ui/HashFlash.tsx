"use client";

import { useEffect } from "react";

function flashTarget(targetId: string) {
  if (!targetId) return;

  const target = document.getElementById(targetId);
  if (!target) return;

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

export function HashFlash() {
  useEffect(() => {
    const run = () => flashTarget(window.location.hash.replace("#", ""));

    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, []);

  return null;
}

export function TargetFlash({ targetId }: { targetId?: string }) {
  useEffect(() => {
    if (!targetId) return;
    flashTarget(targetId);
  }, [targetId]);

  return null;
}
