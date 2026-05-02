import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export function CTA() {
  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10 xl:py-16">
      <Container>
        <div className="rounded-[2rem] bg-[linear-gradient(135deg,#0b57d0_0%,#1664e4_45%,#2d7ff9_100%)] p-7 shadow-[0_18px_60px_rgba(37,99,235,0.28)] sm:p-9 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            {site.home.cta.eyebrow}
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {site.home.cta.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
            {site.home.cta.description}
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              {site.home.cta.button}
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path
                  d="M4 10h9m0 0-4-4m4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
            >
              View legal pages
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path
                  d="M5.5 4.5h6.2a1 1 0 0 1 .7.3l2.8 2.8a1 1 0 0 1 .3.7v7.2a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="M11.5 4.5V8h3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
