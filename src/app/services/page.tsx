import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Services | TechVanta Labs",
  description: "Custom software, websites, mobile apps, branding, and marketing.",
};

export default function ServicesPage() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.08),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.035)_1px,transparent_1px)] bg-[size:34px_34px] opacity-40" />
      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <SectionHeading
              eyebrow={site.servicesPage.eyebrow}
              title={site.servicesPage.title}
              description={site.servicesPage.description}
            />
            <p className="mt-8 max-w-3xl text-base leading-8 text-slate-600">
              {site.servicesPage.intro}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-blue-100 bg-white/95 p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                Approach
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                We keep delivery practical, aligned, and easy for teams to adopt.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                Outcome
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Systems that support growth without adding unnecessary complexity.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {site.servicesPage.items.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(37,99,235,0.08)]"
            >
              <div className="inline-flex rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                {item.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              <ul className="mt-5 grid gap-3">
                {item.details.map((detail) => (
                  <li key={detail} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
