import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About | TechVanta Labs",
  description: "About TechVanta Labs, our mission, vision, and values.",
};

function AboutIcon({ kind }: { kind: string }) {
  const common = "h-5 w-5 text-blue-600";

  switch (kind) {
    case "Purpose":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 4l7 4v8l-7 4-7-4V8l7-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Trust":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3l6 2.2v5.5c0 4.2-2.7 7.9-6 9.3-3.3-1.4-6-5.1-6-9.3V5.2L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="m9.5 12 1.8 1.8 3.2-3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Practical":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19h14M7 16l3-6 3 3 4-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Security":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M4.5 5.5 12 3l7.5 2.5V12c0 5.2-3.3 8.8-7.5 9.8C7.8 20.8 4.5 17.2 4.5 12V5.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "Client":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 13c2.8 0 5-2.2 5-5s-2.2-5-5-5-5 2.2-5 5 2.2 5 5 5Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4.5 21c1.6-3.2 4.3-5 7.5-5s5.9 1.8 7.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Quality":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="m12 3 2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "Collab":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M8 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm8 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4.5 19c1.3-2.6 3.3-4 5.5-4s4.2 1.4 5.5 4M13.5 19c.8-1.6 2-2.7 3.5-3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" /></svg>;
  }
}

const highlights = [
  { label: "Bhopal Based", value: "Local roots, national reach." },
  { label: "Serving Across India", value: "Built for distributed teams." },
  { label: "Enterprise-Grade Solutions", value: "Structured systems that scale." },
  { label: "Client-Centric Delivery", value: "Close collaboration and support." },
];

const valueIcons = ["Purpose", "Trust", "Practical", "Security", "Client", "Quality", "Collab"] as const;

export default function AboutPage() {
  const [firstValues, finalValue] = [
    site.aboutPage.values.slice(0, 6),
    site.aboutPage.values[6],
  ];

  return (
    <main className="bg-white">
      <section className="relative overflow-hidden border-b border-blue-100 bg-white py-14 lg:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.1),transparent_26%),linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.04)_1px,transparent_1px)] bg-[size:34px_34px] opacity-35" />

        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-blue-200 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700 shadow-sm">
                About TechVanta Labs
              </span>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-5xl xl:text-[4rem] xl:leading-[1.02]">
                Building technology that grows with your business
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                {site.aboutPage.description}
              </p>

              <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm">
                  <p className="text-lg font-semibold text-slate-950">Bhopal</p>
                  <p className="mt-1 text-xs text-slate-500">Based in India</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm">
                  <p className="text-lg font-semibold text-slate-950">PAN India</p>
                  <p className="mt-1 text-xs text-slate-500">Serving clients</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm">
                  <p className="text-lg font-semibold text-slate-950">ERP + Apps</p>
                  <p className="mt-1 text-xs text-slate-500">Enterprise focus</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-blue-100/40 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-white p-5 shadow-[0_20px_60px_rgba(37,99,235,0.08)] sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="h-2 w-20 rounded-full bg-blue-600/80" />
                    <div className="mt-5 space-y-3">
                      <div className="h-3 w-4/5 rounded-full bg-slate-200" />
                      <div className="h-3 w-5/6 rounded-full bg-slate-200" />
                      <div className="h-3 w-2/3 rounded-full bg-slate-200" />
                    </div>
                  </div>
                  <div className="rounded-2xl border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                      Digital Systems
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {["ERP", "CRM", "LMS", "BI"].map((item) => (
                        <div key={item} className="rounded-xl bg-white p-3 shadow-sm">
                          <p className="text-base font-semibold text-slate-950">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-950 px-5 py-4 text-white">
                  <p className="text-sm font-medium text-blue-200">Technology Vision</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Practical, scalable, and built to support long-term business growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-blue-100 bg-white py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
                Company Story
              </p>
              <div className="mt-4 space-y-4 text-base leading-8 text-slate-600">
                {site.aboutPage.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item) => (
                <article
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)] p-4 shadow-sm"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.value}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-blue-100 bg-white py-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-6 shadow-[0_18px_40px_rgba(37,99,235,0.08)]">
              <div className="inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-blue-100">
                <AboutIcon kind="Purpose" />
              </div>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Mission
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
                Purpose-built digital solutions
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{site.aboutPage.mission}</p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.05)]">
              <div className="inline-flex rounded-xl bg-blue-50 p-3 shadow-sm ring-1 ring-inset ring-blue-100">
                <AboutIcon kind="Trust" />
              </div>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Vision
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
                Trusted technology for a digital-first world
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{site.aboutPage.vision}</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="border-b border-blue-100 bg-white py-16">
        <Container>
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
              Values
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Principles that shape every delivery
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
              Our values guide how we design, build, communicate, and support every project.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {firstValues.map((value, index) => (
              <article
                key={value.title}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_36px_rgba(37,99,235,0.08)]"
              >
                <div className="inline-flex rounded-xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100">
                  <AboutIcon kind={valueIcons[index]} />
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-950">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{value.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            <article className="rounded-2xl border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-5 shadow-sm xl:col-span-1">
              <div className="inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-blue-100">
                <AboutIcon kind="Collab" />
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-950">
                {finalValue.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{finalValue.description}</p>
            </article>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
                How we apply it
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                We use collaboration to keep delivery practical, aligned, and responsive from start to finish.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14">
        <Container>
          <div className="rounded-2xl border border-blue-100 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-6 shadow-[0_14px_40px_rgba(37,99,235,0.08)] sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Ready to build smarter digital systems?
            </p>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-base leading-8 text-slate-600">
                Let’s talk about a platform, product, or digital workflow that fits your business.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
