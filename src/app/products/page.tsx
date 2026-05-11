import type { Metadata } from "next";
import Link from "next/link";

import { ProductsSlider } from "@/components/products/ProductsSlider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

function ProductIcon({ kind }: { kind: string }) {
  const common = "h-6 w-6 transition-all duration-300";

  switch (kind) {
    case "Video":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="4.5" y="7" width="11" height="10" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M15.5 10l4-2v8l-4-2v-4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Helpdesk":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M6.5 13.5v-2.2a5.5 5.5 0 0 1 11 0v2.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M6.5 13.5a2 2 0 0 0-2 2v.3a2 2 0 0 0 2 2h1v-6.3h-1Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 13.5h-1V20h1a2 2 0 0 0 2-2v-.5a2 2 0 0 0-2-2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M10 20h3.8a2.2 2.2 0 0 0 2.2-2.2V16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Medicine":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M8 4h8v16H8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M10 8h4M10 12h4M10 16h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 6v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Finance":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 15l3-4 3 2 4-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Government":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M4 19h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6 10h12L12 5 6 10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 10v6M12 10v6M16 10v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}

function CommitmentIcon({ kind }: { kind: string }) {
  const common = "h-5 w-5 transition-all duration-300";

  switch (kind) {
    case "Support":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3a8.5 8.5 0 0 0-8.5 8.5v3A2.5 2.5 0 0 0 6 17h1v-5H5.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 3a8.5 8.5 0 0 1 8.5 8.5v3A2.5 2.5 0 0 1 18 17h-1v-5h1.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Briefcase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="4" y="7" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4 12h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Message":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M6 6h12v8H8.5L6 17V6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 10h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3l7 4v5c0 4.8-3.2 8.2-7 9.7-3.8-1.5-7-4.9-7-9.7V7l7-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}

function SpotlightCard({
  product,
}: {
  product: (typeof site.productsPage.items)[number];
}) {
  const isDark = product.title === "FinEdge";

  return (
    <article
      className={`group relative flex min-h-[360px] w-[82vw] max-w-[330px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[1.6rem] border p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(37,99,235,0.14)] md:hidden ${
        isDark
          ? "border-slate-200 bg-slate-950 text-white hover:border-blue-400 hover:shadow-[0_24px_60px_rgba(37,99,235,0.22)]"
          : "border-blue-100 bg-white hover:border-blue-200"
      }`}
    >
      <div
        className={`absolute inset-0 ${
          isDark
            ? "bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.16),transparent_38%),linear-gradient(180deg,rgba(8,15,35,0.02),rgba(8,15,35,0.1))]"
            : "bg-[radial-gradient(circle_at_top_left,rgba(96,165,250,0.14),transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.32),rgba(255,255,255,0))]"
        }`}
      />

      <div className="relative flex h-full flex-col">
        <div>
          <div
            className={`inline-flex rounded-2xl p-3 ring-1 ring-inset transition-all duration-300 ${
              isDark
                ? "mobile-card-icon bg-white/10 text-slate-200 ring-white/10 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-500 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.14)]"
                : "mobile-card-icon bg-white text-blue-700 ring-blue-100 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]"
            }`}
          >
            <ProductIcon kind={product.icon} />
          </div>
      <h3 className={`mt-4 text-2xl font-semibold tracking-tight ${isDark ? "text-white" : "text-slate-950"}`}>
        {product.title}
      </h3>
      <p className={`mt-3 text-sm leading-7 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
        {product.description}
      </p>
      <p className={`mt-4 text-sm leading-7 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
        {product.summary}
      </p>
      <ul className="mt-5 space-y-3">
        {product.features.slice(0, 3).map((feature) => (
          <li
                key={feature}
                className={`flex items-start gap-3 text-sm leading-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}
              >
                <span
                  className={`mt-2 h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                    isDark ? "bg-blue-300 group-hover:bg-white" : "bg-blue-600 group-hover:bg-blue-500"
                  }`}
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {"href" in product && typeof product.href === "string" ? (
            <Link
              href={product.href}
              target="_blank"
              rel="noreferrer noopener"
              className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-transform duration-300 group-hover:translate-x-1 ${
                isDark ? "text-blue-300" : "text-blue-700"
              }`}
            >
              Visit Website <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export const metadata: Metadata = {
  title: "Products | TechVanta Labs",
  description: "Product spotlight for FinEdge and Civica Core by TechVanta Labs.",
};

export default function ProductsPage() {
  const products = site.productsPage.items;
  const spotlightGridCols = products.length === 4 ? "xl:grid-cols-2" : products.length > 2 ? "xl:grid-cols-3" : "xl:grid-cols-2";

  return (
    <div className="bg-white text-slate-950">
      <ProductsSlider />

      <section className="bg-white pt-0 pb-6 sm:pt-6 sm:pb-8 lg:py-10 xl:py-16">
        <Container>
          <SectionHeading
            eyebrow={site.productsPage.eyebrow}
            title={site.productsPage.title}
            description={site.productsPage.description}
          />
          <p className="mt-5 max-w-4xl text-base leading-8 text-slate-600">
            {site.productsPage.intro}
          </p>

          <div className="mt-8 md:hidden">
            <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pr-1">
              {site.productsPage.items.map((product) => (
                <SpotlightCard key={product.title} product={product} />
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between px-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                Swipe to browse
              </p>
              <div className="flex gap-1.5">
                {site.productsPage.items.map((product) => (
                  <span key={product.title} className="h-1.5 w-6 rounded-full bg-slate-200" />
                ))}
              </div>
            </div>
          </div>

          <div className={`mt-8 hidden gap-5 md:grid md:grid-cols-2 ${spotlightGridCols}`}>
            {products.map((product) => {
              const isDark = product.title === "FinEdge";

              return (
                <article
                  key={product.title}
                  className={`group rounded-[1.6rem] border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(37,99,235,0.14)] ${
                    isDark
                      ? "border-slate-200 bg-slate-950 text-white hover:border-blue-400 hover:shadow-[0_24px_60px_rgba(37,99,235,0.22)]"
                      : "border-blue-100 bg-white hover:border-blue-200"
                  }`}
                >
                  <div
                    className={`inline-flex rounded-2xl p-3 ring-1 ring-inset transition-all duration-300 ${
                      isDark
                        ? "mobile-card-icon bg-white/10 text-slate-200 ring-white/10 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-500 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.14)]"
                        : "mobile-card-icon bg-white text-blue-700 ring-blue-100 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]"
                    }`}
                  >
                    <ProductIcon kind={product.icon} />
                  </div>
                  <h3 className={`mt-4 text-2xl font-semibold tracking-tight ${isDark ? "text-white" : "text-slate-950"}`}>
                    {product.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-7 ${isDark ? "text-slate-200" : "text-slate-600"}`}>
                    {product.description}
                  </p>
                  <p className={`mt-4 text-sm leading-7 ${isDark ? "text-slate-200" : "text-slate-600"}`}>
                    {product.summary}
                  </p>
                <p className={`mt-4 text-sm leading-7 ${isDark ? "text-slate-200" : "text-slate-600"}`}>
                  {product.spotlight}
                </p>
                <ul className="mt-5 space-y-3">
                  {product.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-3 text-sm leading-6 ${isDark ? "text-slate-200" : "text-slate-600"}`}
                      >
                        <span
                          className={`mt-2 h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                            isDark ? "bg-blue-300 group-hover:bg-white" : "bg-blue-600 group-hover:bg-blue-500"
                          }`}
                        />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {"href" in product && typeof product.href === "string" ? (
                  <Link
                    href={product.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-transform duration-300 group-hover:translate-x-1 ${
                      isDark ? "text-blue-300" : "text-blue-700"
                    }`}
                  >
                    Visit Website <span aria-hidden="true">→</span>
                  </Link>
                ) : null}
              </article>
            );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-6 sm:py-8 lg:py-10 xl:py-16">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
              Client Commitment
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              What TechVanta Labs stands for
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {site.productsPage.commitments.map((item) => (
              <article
                key={item.title}
                className="group rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]"
              >
                <div className="mobile-card-icon inline-flex rounded-2xl bg-white p-3 text-blue-700 ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
                  <CommitmentIcon kind={item.icon} />
                </div>
                <p className="mt-4 text-sm font-semibold text-slate-950">{item.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
