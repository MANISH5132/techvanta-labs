import type { Metadata } from "next";
import Image from "next/image";

import { GuideChapterView } from "@/components/guide/GuideContent";
import { grievanceOfficer, site } from "@/data/site";
import { GUIDE_DATE, GUIDE_VERSION } from "@/data/user-guide";
import { prepareGuide } from "@/lib/user-guide-page";

// A4 print layout of the user guide. scripts/user-guide/build-pdf.mjs opens this page in headless Chrome and saves the PDF.
export const metadata: Metadata = {
  title: "Personal Desktop Screen User Guide (print layout)",
  robots: { index: false, follow: false },
};

const PRINT_CSS = `
@page { size: A4; margin: 16mm 15mm 18mm 15mm; @bottom-center { content: "Personal Desktop Screen user guide · version ${GUIDE_VERSION} · page " counter(page); font: 8pt Arial, sans-serif; color: #64748b; } }
@page :first { margin: 0; @bottom-center { content: none; } }
html, body { background: #fff !important; }
body > div > header, body > div > footer, body > div > a, .site-watermark { display: none !important; }
body > div { display: block !important; min-height: 0 !important; }
* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.guide-print { zoom: 0.82; }
.guide-print .anchor-target { scroll-margin-top: 0; }
.guide-cover { height: 297mm; width: 210mm; box-sizing: border-box; padding: 26mm 22mm 18mm; display: flex; flex-direction: column; justify-content: space-between; background: linear-gradient(180deg,#eff6ff 0%,#ffffff 62%); break-after: page; zoom: 1; }
.guide-chapter { break-before: page; padding-top: 0 !important; }
.guide-toc-page { break-after: page; }
.guide-step, .guide-figure, .guide-callout { break-inside: avoid; }
.guide-table { break-inside: avoid; }
.guide-h3 { break-after: avoid; }
.guide-chapter-head { break-after: avoid; }
`;

export default function GuidePrintPage() {
  const { ctx, toc, chapters } = prepareGuide("print");
  const g = grievanceOfficer;

  return (
    <div className="bg-white text-slate-950">
      <style dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />

      <section className="guide-cover" aria-label="Cover">
        <div className="flex items-center gap-3">
          <Image src="/brand/techvanta-mark.png" alt="" width={44} height={44} unoptimized className="h-11 w-11 object-contain" />
          <span className="text-lg font-semibold tracking-tight">{site.companyInfo.name}</span>
        </div>
        <div>
          <span className="relative block h-28 w-28 overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-inset ring-blue-100">
            <Image src="/products/multidesktoplogo.png" alt="Personal Desktop Screen logo" fill sizes="112px" unoptimized className="object-cover" />
          </span>
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">User guide</p>
          <h1 className="mt-3 text-5xl font-semibold leading-tight tracking-tight">Personal Desktop Screen</h1>
          <p className="mt-4 text-2xl text-slate-600">Your Space. Your Files. Your Control.</p>
          <p className="mt-10 text-lg text-slate-700">
            Step by step, from download and install to everyday use.
          </p>
          <p className="mt-2 text-base text-slate-500">
            Version {GUIDE_VERSION} · For Windows 10 and 11 · {GUIDE_DATE}
          </p>
        </div>
        <div className="border-t border-slate-300 pt-5 text-sm leading-6 text-slate-600">
          <p className="font-semibold text-slate-900">{g.company}</p>
          <p>{g.address}</p>
          <p>
            {g.email} · {g.phone} · techvantalabs.com
          </p>
          <p className="mt-2 text-xs text-slate-500">GSTIN 23AAMCT5122H1ZG · The latest version of this guide is at techvantalabs.com/products/personal-desktop-screen/user-guide</p>
        </div>
      </section>

      <div className="guide-print mx-auto px-0">
        <section className="guide-toc-page" aria-labelledby="toc-title">
          <h2 id="toc-title" className="text-3xl font-semibold tracking-tight">
            Contents
          </h2>
          <ol className="mt-6 space-y-5">
            {toc.map((chapter) => (
              <li key={chapter.id}>
                <p className="text-lg font-semibold text-slate-950">
                  <span className="mr-3 inline-block w-7 text-blue-700">{chapter.number}</span>
                  {chapter.title}
                </p>
                <p className="ml-10 mt-1 text-sm leading-6 text-slate-600">{chapter.sections.map((s) => s.title).join(" · ")}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 rounded-xl border border-blue-200 bg-blue-50 p-4 text-[15px] leading-7 text-slate-800">
            Your files are safe. The app never moves, copies or deletes your files when you switch screens.
          </p>
        </section>

        {chapters.map((chapter, index) => (
          <GuideChapterView key={chapter.id} chapter={chapter} number={index + 1} ctx={ctx} />
        ))}
      </div>
    </div>
  );
}
