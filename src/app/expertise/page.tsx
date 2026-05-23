import type { Metadata } from "next";

import { ExpertiseSlider } from "@/components/expertise/ExpertiseSlider";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

const expertiseHoverImages: Record<string, string> = {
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

function ReasonIcon({ kind }: { kind: string }) {
  const common = "h-5 w-5 transition-all duration-300";

  switch (kind) {
    case "Team":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="9" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16.5" cy="9.5" r="2.25" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M4.5 19c.8-3.2 3-4.7 4.5-4.7s3.7 1.5 4.5 4.7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M13 19c.5-2 1.8-3 3.5-3s3 1 3.5 3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Tailored":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 7h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 17h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="9" cy="7" r="1.9" fill="white" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="15" cy="12" r="1.9" fill="white" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="11" cy="17" r="1.9" fill="white" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "Scale":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 17 17 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M8.5 5H17v8.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Support":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12 3a8.5 8.5 0 0 0-8.5 8.5v3A2.5 2.5 0 0 0 6 17h1v-5H5.7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 3a8.5 8.5 0 0 1 8.5 8.5v3A2.5 2.5 0 0 1 18 17h-1v-5h1.3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 19h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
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
            <p className="mt-4 text-base leading-8 text-slate-600">
              {site.expertisePage.description}
            </p>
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

          <div className="mt-8 rounded-[1.6rem] border border-blue-100 bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              {site.expertisePage.title}
            </h3>
            <p className="mt-3 text-base leading-8 text-slate-600">
              {site.expertisePage.description}
            </p>
            {site.expertisePage.highlights?.length ? (
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {site.expertisePage.highlights.map((point) => (
                  <li key={point} className="flex gap-3 text-base leading-7 text-slate-600">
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
                className="group relative w-full max-w-[24rem] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(37,99,235,0.10)] md:w-[calc(50%-0.625rem)] xl:w-[calc(33.333%-0.9rem)]"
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
                    <div className="mobile-card-icon inline-flex shrink-0 rounded-2xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/15 group-hover:backdrop-blur-sm">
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
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600 transition-colors duration-300 group-hover:bg-white" aria-hidden="true" />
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
              Why TechVanta Labs
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              What makes us stand out
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Practical delivery, tailored thinking, and support that stays close to the work.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {site.expertisePage.reasons.map((item) => (
              <article
                key={item.title}
                className="group rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]"
              >
                <div className="mobile-card-icon inline-flex rounded-2xl bg-white p-3 text-blue-700 ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
                  <ReasonIcon kind={item.icon} />
                </div>
                <h3 className="card-title mt-4 text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
