import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export function ProductsPreview() {
  return (
    <section id="products" className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
      <Container>
        <SectionHeading
          eyebrow={site.home.productsPreview.eyebrow}
          title={site.home.productsPreview.title}
          description={site.home.productsPreview.description}
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {site.home.productsPreview.items.map((product) => (
            <article
              key={product.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(37,99,235,0.10)]"
            >
              <div className="inline-flex rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                Premium Product
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-slate-950">
                {product.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{product.description}</p>
            </article>
          ))}
        </div>

        <Link
          href="/products"
          className="mt-6 inline-flex items-center rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-md"
        >
          Explore product details
        </Link>
      </Container>
    </section>
  );
}
