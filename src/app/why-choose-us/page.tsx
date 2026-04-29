import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Why Choose Us | TechVanta Labs",
  description: "Experienced team, tailored solutions, scalable delivery, and support.",
};

export default function WhyChooseUsPage() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.08),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.035)_1px,transparent_1px)] bg-[size:34px_34px] opacity-40" />
      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <SectionHeading
              eyebrow={site.whyChooseUsPage.eyebrow}
              title={site.whyChooseUsPage.title}
              description={site.whyChooseUsPage.description}
            />
            <p className="mt-8 max-w-3xl text-base leading-8 text-slate-600">
              {site.whyChooseUsPage.intro}
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white/95 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Partnership Focus
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              We work like a delivery partner, not just a vendor.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {site.whyChooseUsPage.items.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(37,99,235,0.08)]"
            >
              <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
