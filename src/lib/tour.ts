/** Wrap an index into 0..length-1 (works for negative steps). */
export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

/** Next position in a chapter/step tour; moves to the next chapter after the last step. */
export function nextPosition(chapterSizes: number[], chapter: number, step: number): { chapter: number; step: number } {
  if (chapterSizes.length === 0) return { chapter: 0, step: 0 };
  if (step + 1 < (chapterSizes[chapter] ?? 0)) return { chapter, step: step + 1 };
  return { chapter: wrapIndex(chapter + 1, chapterSizes.length), step: 0 };
}

/** Keyboard target for a roving-tabindex tablist, or null when the key is not handled. */
export function tabKeyTarget(key: string, current: number, length: number): number | null {
  if (key === "ArrowRight" || key === "ArrowDown") return wrapIndex(current + 1, length);
  if (key === "ArrowLeft" || key === "ArrowUp") return wrapIndex(current - 1, length);
  if (key === "Home") return 0;
  if (key === "End") return length - 1;
  return null;
}
