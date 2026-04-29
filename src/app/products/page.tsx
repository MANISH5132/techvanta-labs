import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Products | TechVanta Labs",
  description: "MeDio, FinEdge, and Civica Core product concepts.",
};

export default function ProductsPage() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.035)_1px,transparent_1px)] bg-[size:34px_34px] opacity-40" />
      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <SectionHeading
              eyebrow={site.productsPage.eyebrow}
              title={site.productsPage.title}
              description={site.productsPage.description}
            />
            <p className="mt-8 max-w-3xl text-base leading-8 text-slate-600">
              {site.productsPage.intro}
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white/95 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Product Focus
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Product concepts that are practical, industry-specific, and designed for day-to-day use.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {site.productsPage.items.map((product) => (
            <article
              key={product.title}
              className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(37,99,235,0.08)]"
            >
              <div className="inline-flex rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                Premium Product
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-slate-950">
                {product.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{product.description}</p>
              <ul className="mt-5 grid gap-3">
                {product.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
                    <span>{feature}</span>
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
