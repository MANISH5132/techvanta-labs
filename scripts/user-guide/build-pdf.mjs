// Builds the A4 PDF of the Personal Desktop Screen user guide.
//
// The PDF is made from the print layout page /products/personal-desktop-screen/user-guide/print, which uses the
// same data (src/data/user-guide.ts) as the web page, so the two never differ.
//
//   1. npm run build                (the print page must be in the build)
//   2. npm run guide:pdf            (starts `next start` on a free port, prints the page with headless Chrome, stops the server)
//
// Output: public/products/personal-desktop-screen/Personal-Desktop-Screen-User-Guide.pdf
// Set CHROME_PATH if Chrome is not in the usual place. Set GUIDE_PORT to use a fixed port.
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";

const repoRoot = process.cwd();
const output = path.join(repoRoot, "public", "products", "personal-desktop-screen", "Personal-Desktop-Screen-User-Guide.pdf");
const printPath = "/products/personal-desktop-screen/user-guide/print";

const chromeCandidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = chromeCandidates.find((candidate) => fs.existsSync(candidate));
if (!chrome) {
  console.error("Chrome not found. Set CHROME_PATH to a Chrome or Chromium binary.");
  process.exit(1);
}
if (!fs.existsSync(path.join(repoRoot, ".next", "BUILD_ID"))) {
  console.error("No production build found. Run `npm run build` first.");
  process.exit(1);
}

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitFor(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      /* server not ready yet */
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Server did not answer at ${url}`);
}

const port = Number(process.env.GUIDE_PORT) || (await freePort());
const nextBin = path.join(repoRoot, "node_modules", ".bin", "next");
const server = spawn(nextBin, ["start", "-p", String(port)], { cwd: repoRoot, stdio: ["ignore", "ignore", "inherit"] });

try {
  const url = `http://127.0.0.1:${port}${printPath}`;
  await waitFor(url);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=30000",
      `--print-to-pdf=${output}`,
      url,
    ],
    { stdio: ["ignore", "ignore", "inherit"] },
  );
} finally {
  server.kill();
}

const bytes = fs.readFileSync(output);
const pages = (bytes.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
console.log(`Wrote ${path.relative(repoRoot, output)} (${Math.round(bytes.length / 1024)} KB, ${pages} pages)`);
