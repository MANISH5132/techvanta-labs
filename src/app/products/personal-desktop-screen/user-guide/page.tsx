import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { statSync } from "node:fs";
import path from "node:path";

import { GuideChapterView } from "@/components/guide/GuideContent";
import { GuideLightbox } from "@/components/guide/GuideLightbox";
import { GuideToc } from "@/components/guide/GuideToc";
import { Container } from "@/components/ui/Container";
import { GUIDE_DATE, GUIDE_PATH, GUIDE_PDF_PATH, GUIDE_VERSION } from "@/data/user-guide";
import { buildPageMetadata } from "@/lib/seo";
import { imageSrc } from "@/lib/user-guide";
import { prepareGuide } from "@/lib/user-guide-page";

export const metadata: Metadata = buildPageMetadata({
  title: "Personal Desktop Screen User Guide: step-by-step manual",
  description:
    "A step-by-step user guide for Personal Desktop Screen for Windows: download and install, switch and create screens, privacy and PIN lock, notes, sharing on your network, settings, plans and licence, and troubleshooting. With real screenshots and a printable PDF.",
  pathname: GUIDE_PATH,
  keywords: [
    "Personal Desktop Screen user guide",
    "Personal Desktop Screen manual",
    "how to install Personal Desktop Screen",
    "Personal Desktop Screen licence key",
    "Windows multiple desktops folders",
    "TechVanta Labs",
  ],
});

function pdfSizeLabel(): string | null {
  try {
    const bytes = statSync(path.join(process.cwd(), "public", GUIDE_PDF_PATH)).size;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  } catch {
    return null;
  }
}

export default function UserGuidePage() {
  const { ctx, toc, chapters } = prepareGuide("web");
  const pdfSize = pdfSizeLabel();
  const lightboxImages = Array.from(ctx.order.keys()).map((image) => ({ ...ctx.sizes.get(imageSrc(image))!, alt: image.alt }));

  return (
    <div id="top" className="bg-white text-slate-950">
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] py-8 sm:py-10 lg:py-14">
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <Link href="/products" className="text-blue-700 no-underline hover:text-blue-800">
              Products
            </Link>
            <span aria-hidden="true"> / </span>
            <Link href="/products/personal-desktop-screen" className="text-blue-700 no-underline hover:text-blue-800">
              Personal Desktop Screen
            </Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">User guide</span>
          </nav>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-inset ring-blue-100">
                <Image src="/products/multidesktoplogo.png" alt="" fill sizes="64px" className="object-cover" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">User guide</p>
                <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">Personal Desktop Screen user guide</h1>
                <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                  Step by step, from download and install to everyday use. Short steps, real screenshots, no technical words.
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  For version {GUIDE_VERSION} · Windows 10 and 11 · Updated {GUIDE_DATE}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={GUIDE_PDF_PATH}
                download
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-slate-800"
              >
                Download PDF{pdfSize ? ` (${pdfSize})` : ""}
              </a>
              <Link
                href="/products/personal-desktop-screen"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 no-underline transition-colors hover:border-blue-200 hover:text-blue-700"
              >
                Download the app
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-14 sm:pb-16">
        <Container>
          <div className="grid gap-0 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
            <div className="contents min-w-0 lg:order-1 lg:block">
              <GuideToc chapters={toc} />
            </div>
            <div className="min-w-0 lg:order-2">
              <div className="mx-auto max-w-3xl pt-6 lg:mx-0 lg:pt-0">
                {chapters.map((chapter, index) => (
                  <GuideChapterView key={chapter.id} chapter={chapter} number={index + 1} ctx={ctx} />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <GuideLightbox images={lightboxImages} />
    </div>
  );
}
