import type { Metadata } from "next";

import {
  AppWindow,
  BarChart3,
  Check,
  Cloud,
  Cpu,
  LineChart,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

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

type WhyTechVantaCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
};

const whyTechVantaCards: WhyTechVantaCard[] = [
  {
    icon: Cpu,
    title: "Digital Expertise",
    description:
      "Modern technology solutions designed to improve efficiency, innovation, and scalable business growth.",
    bullets: [
      "Industry-focused technology solutions",
      "Scalable digital transformation",
      "Future-ready business systems",
    ],
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    description:
      "Transform business data into actionable insights through intuitive analytics and reporting tools.",
    bullets: [
      "Interactive performance dashboards",
      "Automated reporting systems",
      "Trend and growth analysis",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description:
      "Secure and scalable cloud solutions optimized for flexibility, reliability, and operational efficiency.",
    bullets: [
      "Cloud migration services",
      "Scalable infrastructure management",
      "Optimized cloud environments",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    description:
      "Comprehensive security solutions protecting systems, applications, and critical business information.",
    bullets: [
      "Threat prevention strategies",
      "Risk and compliance management",
      "Continuous security monitoring",
    ],
  },
  {
    icon: LineChart,
    title: "Business Analytics",
    description:
      "Advanced analytics solutions enabling smarter planning, forecasting, and strategic decision-making.",
    bullets: [
      "Predictive business analytics",
      "Customer behavior insights",
      "Operational performance analysis",
    ],
  },
  {
    icon: AppWindow,
    title: "App Development",
    description:
      "Custom web and mobile applications delivering seamless, scalable, and user-focused digital experiences.",
    bullets: [
      "Mobile and web applications",
      "Scalable application architecture",
      "User-centric digital experiences",
    ],
  },
];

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
              <p className="mt-4 whitespace-pre-line text-justify text-base leading-8 text-slate-600">
                {site.expertisePage.intro}
              </p>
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
            {whyTechVantaCards.map((item) => (
              <article
                key={item.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-slate-200 bg-white/95 p-5 shadow-sm backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-[5px] hover:border-blue-300 hover:shadow-[0_22px_55px_rgba(37,99,235,0.12)]"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -inset-24 bg-[radial-gradient(circle_at_25%_20%,rgba(59,130,246,0.14),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(99,102,241,0.12),transparent_60%)]" />
                </div>

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mobile-card-icon inline-flex w-fit rounded-2xl bg-gradient-to-br from-blue-50 via-white to-white p-3 text-blue-700 ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white group-hover:ring-blue-600 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="card-title mt-4 text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>

                  <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                    {item.bullets.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600"
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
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
