import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const repoRoot = process.cwd();
const brandDir = path.join(repoRoot, "public", "brand");

const candidates = [
  path.join(brandDir, "techvanta-mark-source.png"),
  path.join(brandDir, "techvanta-mark-source.jpg"),
  path.join(brandDir, "techvanta-mark-source.jpeg"),
  path.join(brandDir, "echvanta-mark-source.jpg"),
  path.join(brandDir, "echvanta-mark-source.jpeg"),
  path.join(brandDir, "echvanta-mark-source.png"),
];

async function firstExistingFile(paths) {
  for (const filePath of paths) {
    try {
      await fs.access(filePath);
      return filePath;
    } catch {
      // ignore
    }
  }
  return null;
}

function isNearWhite(r, g, b) {
  const threshold = 245;
  const maxDiff = 18;
  return (
    r >= threshold &&
    g >= threshold &&
    b >= threshold &&
    Math.abs(r - g) <= maxDiff &&
    Math.abs(r - b) <= maxDiff &&
    Math.abs(g - b) <= maxDiff
  );
}

const inputPath = await firstExistingFile(candidates);
if (!inputPath) {
  console.error(
    "Logo source image not found. Expected one of:\n" + candidates.map((p) => `- ${p}`).join("\n"),
  );
  process.exit(1);
}

const outputPath = path.join(brandDir, "techvanta-mark.png");

const { data, info } = await sharp(inputPath).rotate().ensureAlpha().raw().toBuffer({
  resolveWithObject: true,
});

const rgba = Buffer.from(data);
for (let i = 0; i < rgba.length; i += 4) {
  const r = rgba[i];
  const g = rgba[i + 1];
  const b = rgba[i + 2];

  if (isNearWhite(r, g, b)) rgba[i + 3] = 0;
}

await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(outputPath);

console.log(`Updated: ${path.relative(repoRoot, outputPath)} (source: ${path.basename(inputPath)})`);
