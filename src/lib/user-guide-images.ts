import { readFileSync } from "node:fs";
import path from "node:path";

import type { GuideChapter } from "@/data/user-guide";
import { collectImages, imageSrc, pngSize, type SizedImage } from "@/lib/user-guide";

/** Reads the real size of every guide picture from public/ at build time. A missing file fails the build. */
export function loadGuideImages(chapters: GuideChapter[]): Map<string, SizedImage> {
  const map = new Map<string, SizedImage>();
  for (const image of collectImages(chapters)) {
    const src = imageSrc(image);
    if (map.has(src)) continue;
    const bytes = readFileSync(path.join(process.cwd(), "public", src));
    const size = pngSize(bytes);
    if (!size) throw new Error(`User guide picture is not a PNG: ${src}`);
    map.set(src, { src, width: size.width, height: size.height, alt: image.alt });
  }
  return map;
}
