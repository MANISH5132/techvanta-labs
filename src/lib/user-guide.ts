import type { GuideBlock, GuideChapter, GuideImage } from "@/data/user-guide";
import { SHOT_BASE } from "@/data/user-guide";

// Pure helpers for the user guide (web page and PDF print page). No fs or React here, so they are easy to test.

export type SizedImage = { src: string; width: number; height: number; alt: string };

export function imageSrc(image: GuideImage): string {
  return `${SHOT_BASE}/${image.file}`;
}

/** Width and height of a PNG from its first 24 bytes, or null if the bytes are not a PNG. */
export function pngSize(bytes: Uint8Array): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 24) return null;
  for (let i = 0; i < signature.length; i++) if (bytes[i] !== signature[i]) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint32(16);
  const height = view.getUint32(20);
  return width > 0 && height > 0 ? { width, height } : null;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type TocSection = { id: string; title: string };
export type TocChapter = { id: string; number: number; title: string; sections: TocSection[] };

export function sectionId(chapterId: string, title: string): string {
  return `${chapterId}-${slugify(title)}`;
}

export function buildToc(chapters: GuideChapter[]): TocChapter[] {
  return chapters.map((chapter, index) => ({
    id: chapter.id,
    number: index + 1,
    title: chapter.title,
    sections: chapter.blocks
      .filter((block): block is Extract<GuideBlock, { type: "h3" }> => block.type === "h3")
      .map((block) => ({ id: sectionId(chapter.id, block.text), title: block.text })),
  }));
}

/** Every picture of the guide in reading order (steps and figures), used by the zoom window. */
export function collectImages(chapters: GuideChapter[]): GuideImage[] {
  const images: GuideImage[] = [];
  for (const chapter of chapters) {
    for (const block of chapter.blocks) {
      if (block.type === "figure") images.push(block.image);
      if (block.type === "steps") for (const step of block.steps) if (step.image) images.push(step.image);
    }
  }
  return images;
}

/** Screenshots that still have to be taken on Windows (slots with no picture yet). */
export function missingShots(chapters: GuideChapter[]): string[] {
  const names: string[] = [];
  for (const chapter of chapters)
    for (const block of chapter.blocks)
      if (block.type === "steps") for (const step of block.steps) if (step.missingShot) names.push(step.missingShot);
  return names;
}

/** True for a text that has no empty step text and no image without alt text. Used by the build-time check. */
export function guideProblems(chapters: GuideChapter[]): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const chapter of chapters) {
    if (ids.has(chapter.id)) problems.push(`duplicate chapter id ${chapter.id}`);
    ids.add(chapter.id);
    for (const block of chapter.blocks) {
      if (block.type === "figure" && !block.image.alt.trim()) problems.push(`figure without alt text: ${block.image.file}`);
      if (block.type === "steps")
        for (const step of block.steps) {
          if (!step.text.trim()) problems.push(`empty step in ${chapter.id}`);
          if (step.image && !step.image.alt.trim()) problems.push(`image without alt text: ${step.image.file}`);
        }
    }
  }
  return problems;
}

/** The chapter being read: the last one whose top edge is at or above `offset` pixels from the top of the window. */
export function activeChapterId(tops: { id: string; top: number }[], offset: number): string | null {
  if (tops.length === 0) return null;
  let active = tops[0]!.id;
  for (const entry of tops) if (entry.top <= offset) active = entry.id;
  return active;
}

export function planLabel(plan: "Basic" | "Standard" | "Pro"): string {
  if (plan === "Basic") return "All plans";
  if (plan === "Standard") return "Standard and Pro plans";
  return "Pro plan";
}
