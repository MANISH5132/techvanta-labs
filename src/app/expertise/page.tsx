import type { Metadata } from "next";

import {
  AppWindow,
  BarChart3,
  CheckCircle2,
  Cloud,
  Cpu,
  LineChart,
  ShieldCheck,
} from "lucide-react";

import { ExpertiseSlider } from "@/components/expertise/ExpertiseSlider";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

const expertiseHoverImages: Record<string, string> = {
  "Digital Expertise":
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
  "Business Intelligence":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
  "Cloud Computing":
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
  "Cyber Security":
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80",
  "Business Analytics":
    "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1400&q=80",
  "App Development":
    "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=80",
};

function getExpertiseHoverImage(title: string) {
  return expertiseHoverImages[title] ?? expertiseHoverImages["Business Intelligence"];
}

function ExpertiseIcon({ kind }: { kind: string }) {
  const common = "h-6 w-6 transition-all duration-300";

  switch (kind) {
    case "Digital":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M7 7h10v10H7V7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 3v2M15 3v2M9 19v2M15 19v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M3 9h2M3 15h2M19 9h2M19 15h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 15h2V9H8v6Zm4 0h2V6h-2v9Zm4 0h2v-4h-2v4Z" fill="currentColor" />
        </svg>
      );
    case "Cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M7.5 18.5h9.2a3.3 3.3 0 0 0 .5-6.56 5.5 5.5 0 0 0-10.7 1.2A2.9 2.9 0 0 0 7.5 18.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12 3l6 2.2v5.5c0 4.2-2.7 7.9-6 9.3-3.3-1.4-6-5.1-6-9.3V5.2L12 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="m9.5 12 1.8 1.8 3.2-3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Analytics":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 15l3-3 3 2 4-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "App":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="6.5" y="3.5" width="11" height="17" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 7h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 16h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

function WhyTechVantaIcon({ kind }: { kind: string }) {
  const common = "h-5 w-5";

  switch (kind) {
    case "Digital":
      return <Cpu className={common} aria-hidden="true" />;
    case "BusinessIntelligence":
      return <BarChart3 className={common} aria-hidden="true" />;
    case "Cloud":
      return <Cloud className={common} aria-hidden="true" />;
    case "Security":
      return <ShieldCheck className={common} aria-hidden="true" />;
    case "Analytics":
      return <LineChart className={common} aria-hidden="true" />;
    case "App":
      return <AppWindow className={common} aria-hidden="true" />;
    default:
      return null;
  }
}

export const metadata: Metadata = buildPageMetadata({
  title: "Expertise | TechVanta Labs",
  description: "Business intelligence, cloud, security, analytics, and app development expertise from TechVanta Labs.",
  pathname: "/expertise",
  keywords: [
    "business intelligence",
    "business analytics",
    "cloud computing",
    "cyber security",
    "app development",
    "dashboards",
    "data reporting",
  ],
});

export default function ExpertisePage() {
  return (
    <div className="bg-white text-slate-950">
      <ExpertiseSlider />

      <section className="bg-white pt-0 pb-6 sm:pt-6 sm:pb-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
              {site.expertisePage.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {site.expertisePage.title}
            </h2>
            {site.expertisePage.intro ? (
              site.expertisePage.intro.split("\n").map((paragraph) => (
                <p key={paragraph} className="mt-4 text-justify text-base leading-8 text-slate-600">
                  {paragraph}
                </p>
              ))
            ) : site.expertisePage.description ? (
              <p className="mt-4 text-base leading-8 text-slate-600">
                {site.expertisePage.description}
              </p>
            ) : null}
            {site.expertisePage.highlights?.length ? (
              <ul className="mt-5 space-y-2 text-base leading-7 text-slate-600">
                {site.expertisePage.highlights.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-5">
            {site.expertisePage.items.map((item) => (
              <article
                key={item.title}
                className="group relative w-full max-w-[24rem] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-xl md:w-[calc(50%-0.625rem)] xl:w-[calc(33.333%-0.9rem)]"
              >
                <div
                  className="hover-image-overlay pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-300"
                  style={{ backgroundImage: `url(${getExpertiseHoverImage(item.title)})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/55 to-slate-950/75" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.08),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.20),transparent_55%)]" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="mobile-card-icon inline-flex shrink-0 rounded-2xl bg-blue-50 p-3 text-primary ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                      <ExpertiseIcon kind={item.icon} />
                    </div>
                    <h3 className="card-title min-w-0 flex-1 text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                    {item.description}
                  </p>
                  {item.details?.length ? (
                    <ul className="mt-4 space-y-2">
                      {item.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex gap-3 text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <div className="mt-6 h-px w-16 bg-gradient-to-r from-blue-600 to-transparent opacity-100 transition-opacity duration-300 group-hover:opacity-80" />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
              WHY TECHVANTA LABS
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              What makes us stand out
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Practical delivery, tailored thinking, and support that stays close to the work.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {site.expertisePage.reasons.map((item) => (
              <article
                key={item.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-slate-200 bg-white/95 p-5 shadow-sm backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-[5px] hover:border-blue-300 hover:shadow-[0_22px_55px_rgba(37,99,235,0.12)]"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -inset-24 bg-[radial-gradient(circle_at_25%_20%,rgba(59,130,246,0.14),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(99,102,241,0.12),transparent_60%)]" />
                </div>

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mobile-card-icon inline-flex w-fit rounded-2xl bg-blue-50 p-3 text-primary ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:ring-primary group-hover:shadow-[0_0_0_6px_rgba(37,99,235,0.12)]">
                    <WhyTechVantaIcon kind={item.icon} />
                  </div>

                  <h3 className="card-title mt-4 text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>

                  <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                    {item.bullets.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span className="flex-1">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
