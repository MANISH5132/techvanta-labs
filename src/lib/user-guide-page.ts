import { guideChapters, type GuideImage } from "@/data/user-guide";
import { buildToc, collectImages, guideProblems } from "@/lib/user-guide";
import { loadGuideImages } from "@/lib/user-guide-images";
import type { GuideRenderContext } from "@/components/guide/GuideContent";

/** Everything the web page and the print page need to render the guide. */
export function prepareGuide(mode: GuideRenderContext["mode"]) {
  const problems = guideProblems(guideChapters);
  if (problems.length) throw new Error(`User guide data problems: ${problems.join("; ")}`);
  const sizes = loadGuideImages(guideChapters);
  const images: GuideImage[] = collectImages(guideChapters);
  const order = new Map<GuideImage, number>(images.map((image, index) => [image, index]));
  const ctx: GuideRenderContext = { mode, sizes, order };
  return { ctx, toc: buildToc(guideChapters), chapters: guideChapters };
}
