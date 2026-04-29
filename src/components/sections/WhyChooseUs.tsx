import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export function WhyChooseUs() {
  return (
    <section className="border-b border-blue-100 bg-white py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow={site.home.whyChooseUsPreview.eyebrow}
          title={site.home.whyChooseUsPreview.title}
          description={site.home.whyChooseUsPreview.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {site.home.whyChooseUsPreview.items.map((item) => (
            <article
              key={item}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(37,99,235,0.10)]"
            >
              <div className="h-2 w-16 rounded-full bg-blue-600/80" />
              <h3 className="mt-5 text-lg font-semibold text-slate-950">{item}</h3>
            </article>
          ))}
        </div>

        <Link
          href="/why-choose-us"
          className="mt-8 inline-flex items-center rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-md"
        >
          Learn why clients choose us
        </Link>
      </Container>
    </section>
  );
}
