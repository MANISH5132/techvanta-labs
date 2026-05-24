import type { Metadata } from "next";

import { WhyChooseUsSlider } from "@/components/why-choose-us/WhyChooseUsSlider";
import { WhyChooseUsVisual } from "@/components/why-choose-us/WhyChooseUsVisual";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Why Choose Us | TechVanta Labs",
  description: site.whyChooseUsPage.description,
  pathname: "/why-choose-us",
  keywords: ["technology partner", "senior-led delivery", "scalable software", "reliable engineering", "client-first delivery"],
});

function WhyChooseUsIcon({ kind }: { kind: string }) {
  const common = "h-5 w-5 transition-all duration-300";

  switch (kind) {
    case "Team":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="9" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16.5" cy="9.5" r="2.25" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4.5 19c.8-3.2 3-4.7 4.5-4.7s3.7 1.5 4.5 4.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M13 19c.5-2 1.8-3 3.5-3s3 1 3.5 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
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
          <path d="M8.5 5H17v8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Support":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3a8.5 8.5 0 0 0-8.5 8.5v3A2.5 2.5 0 0 0 6 17h1v-5H5.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 3a8.5 8.5 0 0 1 8.5 8.5v3A2.5 2.5 0 0 1 18 17h-1v-5h1.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 19h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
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

function WhyChooseUsMiniIcon({ kind }: { kind: "Reliable" | "Tailored" | "Supported" }) {
  const common = "h-4 w-4 transition-all duration-300";

  switch (kind) {
    case "Reliable":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3 5 6v5c0 4.4 2.7 8.5 7 10 4.3-1.5 7-5.6 7-10V6l-7-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="m9.5 12 1.9 1.9L15 10.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Tailored":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 7h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 17h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="9" cy="7" r="1.5" fill="white" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="15" cy="12" r="1.5" fill="white" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="11" cy="17" r="1.5" fill="white" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "Supported":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3a8.5 8.5 0 0 0-8.5 8.5v3A2.5 2.5 0 0 0 6 17h1v-4.5H5.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 3a8.5 8.5 0 0 1 8.5 8.5v3A2.5 2.5 0 0 1 18 17h-1v-4.5h1.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 19h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function WhyChooseUsPage() {
  const whatWeDoHighlights = [
    {
      icon: "Team",
      title: "Strategic Expertise",
      description:
        "Experienced professionals delivering practical, scalable, and future-ready technology solutions aligned with evolving business needs.",
    },
    {
      icon: "Tailored",
      title: "Customized Execution",
      description:
        "Solutions designed specifically around operational workflows, business objectives, and long-term organizational growth strategies.",
    },
    {
      icon: "Scale",
      title: "Proven Reliability",
      description:
        "Structured project execution focused on quality, timely delivery, performance optimization, and scalable digital transformation.",
    },
    {
      icon: "Support",
      title: "Collaborative Support",
      description:
        "Proactive communication and dependable assistance ensuring smooth coordination, faster resolutions, and long-term client relationships.",
    },
  ];

  return (
    <div className="bg-white text-slate-950">
      <WhyChooseUsSlider />

      <section className="bg-white pt-0 pb-8 sm:pt-6 sm:pb-8 lg:py-9 xl:py-12">
        <Container>
          <SectionHeading
            eyebrow={site.whyChooseUsPage.eyebrow}
            title={site.whyChooseUsPage.title}
            description={site.whyChooseUsPage.description}
            descriptionClassName="whitespace-pre-line text-justify !text-base !leading-7 sm:!text-base sm:!leading-7"
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch">
            <div className="flex h-full flex-col rounded-[2.25rem] border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_58%,#ffffff_100%)] p-6 shadow-[0_18px_50px_rgba(37,99,235,0.08)] sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                What We Do
              </p>
              <p className="mt-4 max-w-2xl whitespace-pre-line text-justify !text-base leading-8 text-slate-600 sm:!text-base">
                {site.whyChooseUsPage.intro}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {whatWeDoHighlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-blue-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="mobile-card-icon inline-flex rounded-xl bg-blue-50 p-2.5 text-blue-700 ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
                        <WhyChooseUsIcon kind={highlight.icon} />
                      </div>
                      <p className="card-title min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-lg leading-6 text-blue-600 transition-colors duration-300 group-hover:text-blue-700">
                        {highlight.title}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <WhyChooseUsVisual />
          </div>

        </Container>
      </section>
    </div>
  );
}
