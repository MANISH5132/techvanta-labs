import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export function AboutPreview() {
  return (
    <section id="about" className="border-b border-blue-100 bg-white py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              eyebrow={site.home.aboutPreview.eyebrow}
              title={site.home.aboutPreview.title}
              description={site.home.aboutPreview.description}
            />

            <div className="mt-8 space-y-3">
              {site.home.aboutPreview.points.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
                >
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-600" />
                  <p className="text-sm leading-7 text-slate-700">{point}</p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-md"
            >
              Learn more about us
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:pt-10">
            <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_18px_50px_rgba(37,99,235,0.08)] sm:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Bhopal, India
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
                {site.companyInfo.description}
              </p>
            </div>

            <article className="rounded-3xl border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)] p-6 shadow-sm">
              <div className="text-3xl font-semibold tracking-tight text-slate-950">
                Enterprise
              </div>
              <p className="mt-2 text-sm text-slate-600">Software and platform delivery</p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)] p-6 shadow-sm">
              <div className="text-3xl font-semibold tracking-tight text-slate-950">
                India
              </div>
              <p className="mt-2 text-sm text-slate-600">Serving clients across regions</p>
            </article>

            <article className="rounded-3xl border border-blue-100 bg-blue-600 p-6 text-white shadow-lg sm:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
                Support
              </p>
              <p className="mt-3 text-sm leading-7 text-blue-50">
                Practical support and thoughtful delivery designed to keep work moving.
              </p>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
