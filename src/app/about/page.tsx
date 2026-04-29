import type { Metadata } from "next";

import { AboutSlider } from "@/components/about/AboutSlider";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About | TechVanta Labs",
  description: "About TechVanta Labs, our mission, vision, and values.",
};

function AboutIcon({ kind, className = "" }: { kind: string; className?: string }) {
  const common = `h-5 w-5 text-slate-500 transition-colors duration-200 group-hover:text-white ${className}`.trim();

  switch (kind) {
    case "Corporate":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M4 19h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6 19V7l6-3 6 3v12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 10h2M13 10h2M9 13h2M13 13h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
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
    case "Financial":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 15l3-4 3 2 4-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Future":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3v18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 9h14M7 15h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Mission":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 4l7 4v8l-7 4-7-4V8l7-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Vision":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 4c4 0 7.5 2.7 9 8-1.5 5.3-5 8-9 8s-7.5-2.7-9-8c1.5-5.3 5-8 9-8Z" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "Process":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="8" cy="7" r="1.5" fill="currentColor" />
          <circle cx="16" cy="12" r="1.5" fill="currentColor" />
          <circle cx="10" cy="17" r="1.5" fill="currentColor" />
        </svg>
      );
    case "Values":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="m12 3 2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "Why":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3l8 4.5V12c0 5-3.3 8.5-8 9.8-4.7-1.3-8-4.8-8-9.8V7.5L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "Support":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3a8.5 8.5 0 0 0-8.5 8.5v3A2.5 2.5 0 0 0 6 17h1v-5H5.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 3a8.5 8.5 0 0 1 8.5 8.5v3A2.5 2.5 0 0 1 18 17h-1v-5h1.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" /></svg>;
  }
}

export default function AboutPage() {
  const values = [
    {
      icon: "Mission",
      title: "Engineering With Purpose",
      description: "Every solution is rooted in understanding the real challenge and solving it with intention.",
    },
    {
      icon: "Vision",
      title: "Transparency That Builds Trust",
      description: "Clear communication, open workflows, and accountable delivery across every engagement.",
    },
    {
      icon: "Corporate",
      title: "Innovation That Stays Practical",
      description: "Modern tools only when they create real business value, not noise.",
    },
    {
      icon: "Security",
      title: "Security at the Core",
      description: "Security is built into architecture, process, and delivery from the start.",
    },
    {
      icon: "Support",
      title: "Client-Centric Always",
      description: "We define success by client outcomes, responsiveness, and partnership.",
    },
    {
      icon: "Financial",
      title: "Quality Without Compromise",
      description: "Reliable, performant, scalable systems crafted to a high standard.",
    },
    {
      icon: "Government",
      title: "Growth Through Collaboration",
      description: "Open collaboration leads to better outcomes for teams and clients alike.",
    },
  ];

  const approach = [
    { step: "01", title: "Understand", description: "We begin by understanding your business needs, goals, and constraints.", icon: "Mission" },
    { step: "02", title: "Design", description: "We shape the right solution with clarity, structure, and budget discipline.", icon: "Corporate" },
    { step: "03", title: "Develop", description: "We build secure, scalable software with strong technical execution.", icon: "Financial" },
    { step: "04", title: "Support", description: "We stay with you after launch to keep systems reliable and improving.", icon: "Support" },
  ];

  const reasons = [
    { title: "Experienced & Dedicated Team", description: "Seasoned professionals with ongoing learning and practical delivery discipline.", icon: "Corporate" },
    { title: "Tailored Solutions", description: "No templates. We design around your business requirements and workflows.", icon: "Mission" },
    { title: "Scalable & Reliable Delivery", description: "Structured delivery that supports growth without compromising stability.", icon: "Future" },
    { title: "Client-Centric Support", description: "Responsive support and plain-language communication when you need it.", icon: "Support" },
  ];

  const highlights = [
    { title: "Bhopal Based", description: "Local roots, national reach.", icon: "Corporate" },
    { title: "Across India", description: "Built for distributed teams.", icon: "Government" },
    { title: "Enterprise Ready", description: "Planning shaped around real work.", icon: "Financial" },
    { title: "Client Led", description: "From kickoff to support.", icon: "Future" },
  ];

  return (
    <>
      <AboutSlider />

      <main className="bg-white text-slate-950">
        <section className="border-b border-blue-100 bg-white py-10 sm:py-12 lg:py-14">
          <Container>
            <div className="max-w-5xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                About TechVanta Labs
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 text-balance sm:text-4xl lg:text-[3.4rem] lg:leading-[1.02] xl:text-[3.65rem]">
                Premium digital solutions built for business growth
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-slate-600">
                {site.aboutPage.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  We also support enterprise, government, and financial domain projects with secure,
                  high-performance technology designed for long-term impact.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="group rounded-[1.5rem] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)] p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_32px_rgba(37,99,235,0.08)]"
                >
                  <div className="inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:ring-blue-600">
                    <AboutIcon kind={item.icon} />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-slate-950">{item.title}</p>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-b border-blue-100 bg-[linear-gradient(180deg,#fbfdff_0%,#ffffff_100%)] py-12 sm:py-14 lg:py-16">
          <Container>
            <div className="grid gap-6 lg:grid-cols-2">
              <article className="group rounded-[2rem] border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-6 shadow-[0_18px_50px_rgba(37,99,235,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(37,99,235,0.12)]">
                <div className="inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:ring-blue-600">
                  <AboutIcon kind="Mission" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">Mission</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
                  Purpose-built solutions that simplify complexity
                </h3>
                <p className="mt-4 line-clamp-2 text-sm leading-7 text-slate-600 sm:text-base">
                  {site.aboutPage.mission}
                </p>
              </article>

              <article className="group rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_18px_50px_rgba(15,23,42,0.14)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
                <div className="inline-flex rounded-xl bg-white/10 p-3 shadow-sm ring-1 ring-inset ring-white/10 transition-colors duration-300 group-hover:bg-blue-600 group-hover:ring-blue-600">
                  <AboutIcon kind="Vision" className="text-slate-300 group-hover:text-white" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-200">Vision</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                  Trusted technology for a digital-first world
                </h3>
                <p className="mt-4 line-clamp-2 text-sm leading-7 text-slate-300 sm:text-base">
                  {site.aboutPage.vision}
                </p>
              </article>
            </div>
          </Container>
        </section>

        <section className="border-b border-blue-100 bg-white py-12 sm:py-14 lg:py-16">
          <Container>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                How We Work
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                A clear process that keeps delivery practical and predictable
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Our process begins with a deep understanding of your business and continues with transparent planning,
                disciplined execution, and reliable support.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {approach.map((item) => (
                <article
                  key={item.title}
                  className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_36px_rgba(37,99,235,0.08)]"
                >
                  <div className="inline-flex rounded-xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:ring-blue-600">
                    <AboutIcon kind={item.icon} />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-blue-600">{item.step}</p>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-950">{item.title}</h3>
                  <p className="mt-3 max-w-[18rem] line-clamp-2 text-sm leading-7 text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-b border-blue-100 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] py-12 sm:py-14 lg:py-16">
          <Container>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">Values</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Principles that shape every delivery
              </h2>
              <p className="mt-4 line-clamp-2 text-base leading-8 text-slate-600">
                These values guide how we design, build, communicate, and support every project.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {values.map((item) => (
                <article
                  key={item.title}
                  className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_36px_rgba(37,99,235,0.08)]"
                >
                  <div className="inline-flex rounded-xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:ring-blue-600">
                    <AboutIcon kind={item.icon} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-950">{item.title}</h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-b border-blue-100 bg-white py-12 sm:py-14 lg:py-16">
          <Container>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                Why TechVanta Labs
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                What makes us a reliable long-term partner
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                We keep the section compact, practical, and focused on what matters to clients: experience,
                fit, stability, and support.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {reasons.map((item) => (
                <article
                  key={item.title}
                  className="group rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)] p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_36px_rgba(37,99,235,0.08)]"
                >
                  <div className="inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:ring-blue-600">
                    <AboutIcon kind={item.icon} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-950">{item.title}</h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-12 sm:py-14">
          <Container>
            <div className="rounded-[2rem] border border-blue-100 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-6 shadow-[0_14px_40px_rgba(37,99,235,0.08)] sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                    Client Commitment
                  </p>
                  <p className="mt-3 max-w-2xl line-clamp-2 text-base leading-8 text-slate-600">
                    Quick response, clear communication, business-oriented solutions, and a satisfaction-first approach.
                  </p>
                </div>
                <div className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_12px_28px_rgba(37,99,235,0.08)]">
                  <div className="inline-flex rounded-xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:ring-blue-600">
                    <AboutIcon kind="Support" />
                  </div>
                  <p className="text-sm font-semibold text-slate-950">Support within one hour</p>
                  <p className="mt-1 text-sm text-slate-600">for urgent client needs</p>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
