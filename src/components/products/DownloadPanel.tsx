"use client";

import { useSyncExternalStore } from "react";

import type { DownloadPlatform, ProductDownload } from "@/data/product-pages";

type DetectedOs = "windows-x64" | "windows-x86" | "macos" | "mobile" | "other" | "unknown";

function detectOs(): DetectedOs {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod/i.test(ua)) return "mobile";
  // iPadOS reports itself as a Mac; a touch screen gives it away.
  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return "mobile";
  if (/Windows/i.test(ua)) return /Win64|WOW64|x64|amd64|arm64/i.test(ua) ? "windows-x64" : "windows-x86";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macos";
  return "other";
}

const noopSubscribe = () => () => {};

function useDetectedOs(): DetectedOs {
  return useSyncExternalStore(noopSubscribe, detectOs, () => "unknown");
}

function pickRecommended(os: DetectedOs, downloads: ProductDownload[]) {
  const byPlatform = (platform: DownloadPlatform) => downloads.find((item) => item.platform === platform);
  switch (os) {
    case "windows-x64":
      return byPlatform("windows-x64") ?? byPlatform("windows-x86");
    case "windows-x86":
      return byPlatform("windows-x86");
    case "macos":
      return byPlatform("macos-arm64");
    default:
      return undefined;
  }
}

const osLabel: Record<DetectedOs, string> = {
  "windows-x64": "Windows (64-bit)",
  "windows-x86": "Windows (32-bit)",
  macos: "macOS",
  mobile: "a phone or tablet",
  other: "this system",
  unknown: "",
};

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path d="M12 4v11" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="m7 11 5 5 5-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 19h14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function DownloadPanel({
  title,
  version,
  downloads,
  supportedPlatforms,
  requirements,
}: {
  title: string;
  version: string;
  downloads: ProductDownload[];
  supportedPlatforms: DownloadPlatform[];
  requirements: string;
}) {
  const os = useDetectedOs();
  const recommended = pickRecommended(os, downloads);
  const isWindows = os === "windows-x64" || os === "windows-x86";
  const osSupported =
    (isWindows && supportedPlatforms.some((platform) => platform.startsWith("windows"))) ||
    (os === "macos" && supportedPlatforms.includes("macos-arm64"));

  let notice: string | null = null;
  if (os === "mobile") {
    notice = `${title} is a desktop app. Open this page on your computer to download it.`;
  } else if (os !== "unknown" && !recommended && osSupported) {
    notice = `The ${osLabel[os]} installer is shared on request. Fill in the form below or email us and we will send you the download link.`;
  } else if (os !== "unknown" && !osSupported) {
    notice = `${title} is not available for ${osLabel[os]}. Supported: ${requirements}.`;
  }

  return (
    <div className="rounded-[1.75rem] border border-blue-100 bg-white p-5 shadow-[0_18px_40px_rgba(37,99,235,0.10)] sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">Download</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Version {version} · {requirements}
      </p>

      {recommended ? (
        <a
          href={recommended.href}
          download
          className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-blue-600 px-5 py-3.5 text-base font-semibold text-white shadow-[0_12px_24px_rgba(37,99,235,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700"
        >
          <DownloadIcon />
          {recommended.label}
        </a>
      ) : null}
      {recommended ? (
        <p className="mt-2 text-center text-xs text-slate-500">
          {recommended.detail} · {recommended.size} · detected {osLabel[os]}
        </p>
      ) : null}

      {notice ? (
        <p className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">{notice}</p>
      ) : null}

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">All downloads</p>
        <ul className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200">
          {downloads.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                download
                className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-blue-50"
              >
                <span>
                  <span className="block font-semibold text-slate-900">{item.label}</span>
                  <span className="block text-xs text-slate-500">{item.detail}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 text-xs font-semibold text-blue-700">
                  {item.size}
                  <DownloadIcon />
                </span>
              </a>
            </li>
          ))}
          {supportedPlatforms.includes("windows-x64") && !downloads.some((item) => item.platform.startsWith("windows")) ? (
            <li className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
              <span>
                <span className="block font-semibold text-slate-900">Windows installer</span>
                <span className="block text-xs text-slate-500">64-bit · shared on request</span>
              </span>
              <a href="#licence" className="shrink-0 text-xs font-semibold text-blue-700 hover:text-blue-800">
                Request →
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  );
}
