import Image from "next/image";
import type { ReactNode } from "react";

import { pdsPlanFeatures, pdsPlans } from "@/data/pds-plans";
import { grievanceOfficer } from "@/data/site";
import type { CalloutKind, GuideBlock, GuideChapter, GuideImage, GuideStep } from "@/data/user-guide";
import { imageSrc, planLabel, sectionId, type SizedImage } from "@/lib/user-guide";

// Renders the guide chapters. The same components are used by the web page (mode "web", pictures can be zoomed)
// and by the PDF print page (mode "print", plain pictures and no links to the page itself).

export type GuideMode = "web" | "print";

export type GuideRenderContext = {
  mode: GuideMode;
  /** Real picture sizes, keyed by picture path. */
  sizes: Map<string, SizedImage>;
  /** Position of every picture in the guide, for the zoom window. */
  order: Map<GuideImage, number>;
};

const calloutStyle: Record<CalloutKind, { label: string; box: string; badge: string }> = {
  tip: { label: "Tip", box: "border-emerald-200 bg-emerald-50", badge: "bg-emerald-600 text-white" },
  note: { label: "Note", box: "border-blue-200 bg-blue-50", badge: "bg-blue-700 text-white" },
  warning: { label: "Warning", box: "border-amber-300 bg-amber-50", badge: "bg-amber-600 text-white" },
};

function CalloutBox({ kind, title, text }: { kind: CalloutKind; title?: string; text: string }) {
  const style = calloutStyle[kind];
  return (
    <aside className={`guide-callout mt-4 rounded-xl border px-4 py-3 text-[15px] leading-7 text-slate-800 ${style.box}`}>
      <p>
        <span className={`mr-2 inline-block rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${style.badge}`}>{style.label}</span>
        {title ? <strong className="font-semibold text-slate-950">{title}. </strong> : null}
        {text}
      </p>
    </aside>
  );
}

function Picture({ image, ctx }: { image: GuideImage; ctx: GuideRenderContext }) {
  const src = imageSrc(image);
  const size = ctx.sizes.get(src);
  if (!size) throw new Error(`Guide picture has no size: ${src}`);
  const index = ctx.order.get(image) ?? 0;
  // Never show a picture larger than it really is, so small windows stay sharp and do not fill the whole page.
  // On paper a picture is also kept below a maximum height, so a step and its picture fit on one page.
  const maxWidth =
    ctx.mode === "print"
      ? Math.min(size.width, 560, Math.round((340 * size.width) / size.height))
      : Math.min(size.width, 760);
  const img =
    ctx.mode === "print" ? (
      <Image src={src} alt={image.alt} width={size.width} height={size.height} unoptimized priority className="block h-auto w-full" />
    ) : (
      <Image
        src={src}
        alt={image.alt}
        width={size.width}
        height={size.height}
        sizes={`(max-width: 1024px) 100vw, ${maxWidth}px`}
        className="block h-auto w-full"
      />
    );

  return (
    <figure className="guide-figure mt-4 min-w-0" style={{ maxWidth }}>
      <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm">
        {ctx.mode === "web" ? (
          <button
            type="button"
            data-zoom={index}
            aria-label={`Enlarge picture: ${image.alt}`}
            className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
          >
            {img}
            <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-semibold text-white opacity-90 group-hover:opacity-100">
              Zoom
            </span>
          </button>
        ) : (
          img
        )}
      </div>
    </figure>
  );
}

function Step({ step, number, ctx }: { step: GuideStep; number: number; ctx: GuideRenderContext }) {
  return (
    <li className="guide-step relative min-w-0 pl-12">
      <span
        className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full bg-blue-700 text-sm font-bold text-white"
        aria-hidden="true"
      >
        {number}
      </span>
      <p className="text-[16px] font-semibold leading-7 text-slate-950">{step.text}</p>
      {step.detail ? <p className="mt-1 text-[15px] leading-7 text-slate-700">{step.detail}</p> : null}
      {step.callout ? <CalloutBox {...step.callout} /> : null}
      {step.image ? <Picture image={step.image} ctx={ctx} /> : null}
    </li>
  );
}

function Tick({ on }: { on: boolean }) {
  return on ? (
    <span aria-label="Included" className="font-bold text-emerald-700">
      Yes
    </span>
  ) : (
    <span aria-label="Not included" className="text-slate-400">
      –
    </span>
  );
}

const PLAN_ORDER = ["basic", "standard", "pro"] as const;

function PlanTable() {
  return (
    <div className="guide-table mt-4 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[330px] border-collapse text-left text-[14px]">
        <caption className="sr-only">Features included in Basic, Standard and Pro</caption>
        <thead>
          <tr className="bg-slate-100 text-slate-900">
            <th scope="col" className="px-3 py-2 font-semibold">
              Feature
            </th>
            {pdsPlans.map((plan) => (
              <th key={plan.code} scope="col" className="px-3 py-2 text-center font-semibold">
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-slate-200">
            <th scope="row" className="px-2 py-2 font-medium text-slate-800 sm:px-3">
              1 screen included, more screens can be added any time
            </th>
            {pdsPlans.map((plan) => (
              <td key={plan.code} className="px-3 py-2 text-center">
                <Tick on />
              </td>
            ))}
          </tr>
          {pdsPlanFeatures.map((feature) => (
            <tr key={feature.name} className="border-t border-slate-200">
              <th scope="row" className="px-3 py-2 font-medium text-slate-800">
                {feature.name}
              </th>
              {PLAN_ORDER.map((code) => (
                <td key={code} className="px-3 py-2 text-center">
                  <Tick on={PLAN_ORDER.indexOf(code) >= PLAN_ORDER.indexOf(feature.from)} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ block, chapter, ctx }: { block: GuideBlock; chapter: GuideChapter; ctx: GuideRenderContext }): ReactNode {
  switch (block.type) {
    case "h3": {
      const id = sectionId(chapter.id, block.text);
      return (
        <h3 id={id} className="guide-h3 mt-9 scroll-mt-12 lg:scroll-mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-semibold tracking-tight text-slate-950">
          {block.text}
          {block.plan ? (
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-800">{planLabel(block.plan)}</span>
          ) : null}
        </h3>
      );
    }
    case "p":
      return <p className="mt-3 text-[16px] leading-8 text-slate-700">{block.text}</p>;
    case "list":
      return (
        <ul className="mt-3 list-disc space-y-1.5 pl-6 text-[16px] leading-8 text-slate-700 marker:text-blue-600">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="mt-4 space-y-7">
          {block.steps.map((step, i) => (
            <Step key={step.text} step={step} number={i + 1} ctx={ctx} />
          ))}
        </ol>
      );
    case "callout":
      return <CalloutBox kind={block.kind} title={block.title} text={block.text} />;
    case "figure":
      return (
        <div className="mt-4">
          <Picture image={block.image} ctx={ctx} />
          {block.caption ? <p className="mt-2 text-sm leading-6 text-slate-600">{block.caption}</p> : null}
        </div>
      );
    case "table":
      return (
        <div className="guide-table mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[320px] border-collapse text-left text-[15px] leading-6">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr className="bg-slate-100 text-slate-900">
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="px-3 py-2 font-semibold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-slate-200 align-top">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={cell} scope="row" className="px-3 py-2 font-semibold text-slate-900">
                        {cell}
                      </th>
                    ) : (
                      <td key={cell} className="px-3 py-2 text-slate-700">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "faq":
      return (
        <div className="mt-4 space-y-5">
          {block.items.map((item) => (
            <div key={item.q} className="guide-step">
              <h4 className="text-[17px] font-semibold leading-7 text-slate-950">{item.q}</h4>
              <p className="mt-1 text-[16px] leading-8 text-slate-700">{item.a}</p>
            </div>
          ))}
        </div>
      );
    case "planTable":
      return <PlanTable />;
    case "grievance": {
      const g = grievanceOfficer;
      return (
        <div className="guide-callout mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[15px] leading-7 text-slate-700">
          <p className="font-semibold text-slate-950">
            {g.name}, {g.role}
          </p>
          <p>{g.company}</p>
          <p>{g.address}</p>
          <p>
            E-mail: {g.email} · Phone: {g.phone}
          </p>
          <p className="mt-2">{g.acknowledge}</p>
        </div>
      );
    }
  }
}

export function GuideChapterView({ chapter, number, ctx }: { chapter: GuideChapter; number: number; ctx: GuideRenderContext }) {
  return (
    <section id={chapter.id} data-chapter={chapter.id} aria-labelledby={`${chapter.id}-title`} className="guide-chapter scroll-mt-12 break-words lg:scroll-mt-8 pt-12 first:pt-0">
      <header className="guide-chapter-head border-b border-slate-200 pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">Chapter {number}</p>
        <h2 id={`${chapter.id}-title`} className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          {chapter.title}
        </h2>
        <p className="mt-2 text-[16px] leading-7 text-slate-600">{chapter.summary}</p>
      </header>
      {chapter.blocks.map((block, i) => (
        <Block key={i} block={block} chapter={chapter} ctx={ctx} />
      ))}
      {ctx.mode === "web" ? (
        <p className="mt-8">
          <a href="#top" className="text-sm font-semibold text-blue-700 no-underline hover:text-blue-800 hover:underline">
            ↑ Back to top
          </a>
        </p>
      ) : null}
    </section>
  );
}
