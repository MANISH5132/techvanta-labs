import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export function ServicesPreview() {
  return (
    <section id="services" className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
      <Container>
        <SectionHeading
          eyebrow={site.home.servicesPreview.eyebrow}
          title={site.home.servicesPreview.title}
          description={site.home.servicesPreview.description}
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.home.servicesPreview.items.map((item) => (
            <article
              key={item}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(37,99,235,0.10)]"
            >
              <div className="h-2 w-20 rounded-full bg-blue-600/80" />
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">
                {item}
              </h3>
            </article>
          ))}
        </div>

        <Link
          href="/services"
          className="mt-6 inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
        >
          Explore full services
        </Link>
      </Container>
    </section>
  );
}
