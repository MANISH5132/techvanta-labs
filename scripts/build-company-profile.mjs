// Renders scripts/company-profile/profile.html to public/TechVanta-Labs-Company-Profile.pdf
// with headless Chrome. Run: npm run profile:pdf  (set CHROME_PATH if Chrome is elsewhere).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const repoRoot = process.cwd();
const source = path.join(repoRoot, "scripts", "company-profile", "profile.html");
const output = path.join(repoRoot, "public", "TechVanta-Labs-Company-Profile.pdf");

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

execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--allow-file-access-from-files",
    "--virtual-time-budget=10000",
    `--print-to-pdf=${output}`,
    pathToFileURL(source).href,
  ],
  { stdio: ["ignore", "ignore", "inherit"] },
);

const sizeKb = Math.round(fs.statSync(output).size / 1024);
console.log(`Wrote ${path.relative(repoRoot, output)} (${sizeKb} KB)`);
