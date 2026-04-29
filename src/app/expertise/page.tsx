import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Expertise | TechVanta Labs",
  description: "Business intelligence, cloud, security, analytics, and app development.",
};

function ExpertiseIcon({ kind }: { kind: string }) {
  const common = "h-5 w-5 text-blue-600";

  switch (kind) {
    case "Cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M7.5 18.5h9.2a3.3 3.3 0 0 0 .5-6.56 5.5 5.5 0 0 0-10.7 1.2A2.9 2.9 0 0 0 7.5 18.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12 3l6 2.2v5.5c0 4.2-2.7 7.9-6 9.3-3.3-1.4-6-5.1-6-9.3V5.2L12 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="m9.5 12 1.8 1.8 3.2-3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Analytics":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 15l3-3 3 2 4-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "App":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="6.5" y="3.5" width="11" height="17" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 7h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 16h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Chart":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 15h2V9H8v6Zm4 0h2V6h-2v9Zm4 0h2v-4h-2v4Z" fill="currentColor" />
        </svg>
      );
  }
}

export default function ExpertisePage() {
  const featuredItems = site.expertisePage.items;
  const firstRowItems = featuredItems.slice(0, 3);
  const secondRowItems = featuredItems.slice(3);

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.08),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.035)_1px,transparent_1px)] bg-[size:34px_34px] opacity-40" />

      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              {site.expertisePage.eyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              {site.expertisePage.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
              {site.expertisePage.description}
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white/95 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Expertise Snapshot
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {site.expertisePage.intro}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {firstRowItems.map((item) => (
            <article
              key={item.title}
              className="group rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(37,99,235,0.10)]"
            >
              <div className="inline-flex rounded-2xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-colors group-hover:bg-blue-100">
                <ExpertiseIcon kind={item.icon} />
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>

              <div className="mt-6 h-px w-16 bg-gradient-to-r from-blue-600 to-transparent" />
            </article>
          ))}
        </div>

        {secondRowItems.length ? (
          <div className="mt-5 flex justify-center">
            <div className="grid w-full max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
              {secondRowItems.map((item) => (
                <article
                  key={item.title}
                  className="group rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(37,99,235,0.10)]"
                >
                  <div className="inline-flex rounded-2xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-colors group-hover:bg-blue-100">
                    <ExpertiseIcon kind={item.icon} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-6 h-px w-16 bg-gradient-to-r from-blue-600 to-transparent" />
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
