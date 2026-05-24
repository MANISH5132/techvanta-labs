import type { Metadata } from "next";

import { AboutSlider } from "@/components/about/AboutSlider";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About | TechVanta Labs",
  description: "About TechVanta Labs, our mission, vision, and values.",
  pathname: "/about",
  keywords: [
    "about TechVanta Labs",
    "software development company",
    "technology partner",
    "product engineering team",
    "digital solutions agency",
  ],
});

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
    case "Security":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12 3l8 4.5V12c0 5-3.3 8.5-8 9.8C7.3 20.5 4 17 4 12V7.5L12 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 12.5l1.8 1.8 3.7-4.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" /></svg>;
  }
}

export default function AboutPage() {
  const approachHoverImages: Record<string, string> = {
    Discover:
      "/illustrations/about-gallery-01.svg",
    Plan:
      "/illustrations/about-gallery-02.svg",
    Build:
      "/illustrations/about-gallery-03.svg",
    Test:
      "/illustrations/about-gallery-04.svg",
    Deploy:
      "/illustrations/about-gallery-05.svg",
    Optimize:
      "/illustrations/about-gallery-06.svg",
    Collaborate:
      "/illustrations/about-gallery-07.svg",
    Evolve:
      "/illustrations/about-gallery-08.svg",
  };

  function getApproachHoverImage(title: string) {
    return approachHoverImages[title] ?? approachHoverImages.Discover;
  }

  const approach = [
    {
      step: "01",
      title: "Discover",
      description:
        "We analyze your business vision, operational challenges, and goals to identify the right digital transformation strategy.",
      icon: "Vision",
    },
    {
      step: "02",
      title: "Plan",
      description:
        "We create structured roadmaps, define timelines, and align technology decisions with your business objectives.",
      icon: "Process",
    },
    {
      step: "03",
      title: "Build",
      description:
        "We develop secure, scalable, and high-performance solutions using modern technologies and best development practices.",
      icon: "Corporate",
    },
    {
      step: "04",
      title: "Test",
      description:
        "We perform rigorous testing and quality assurance to ensure reliability, security, and seamless user experience.",
      icon: "Security",
    },
    {
      step: "05",
      title: "Deploy",
      description:
        "We ensure smooth deployment with minimal disruption through controlled releases and optimized infrastructure setup.",
      icon: "Government",
    },
    {
      step: "06",
      title: "Optimize",
      description:
        "We continuously monitor, improve, and enhance system performance to support long-term scalability and efficiency.",
      icon: "Financial",
    },
    {
      step: "07",
      title: "Collaborate",
      description:
        "We maintain transparent communication and active collaboration throughout the project lifecycle for better alignment and delivery.",
      icon: "Support",
    },
    {
      step: "08",
      title: "Evolve",
      description:
        "We help businesses adapt to changing market demands with scalable solutions and continuous innovation support.",
      icon: "Future",
    },
  ];

  const highlightsHoverImages: Record<string, string> = {
    "Purpose-Driven Engineering":
      "/illustrations/about-highlight-purpose-driven-engineering.svg",
    "Client-Centric Approach":
      "/illustrations/about-highlight-client-centric-approach.svg",
    "Transparent Collaboration":
      "/illustrations/about-highlight-transparent-collaboration.svg",
    "Practical Innovation":
      "/illustrations/about-highlight-practical-innovation.svg",
    "Security & Reliability":
      "/illustrations/about-highlight-security-and-reliability.svg",
    "Quality Excellence":
      "/illustrations/about-highlight-quality-excellence.svg",
    "Scalable Technology":
      "/illustrations/about-highlight-scalable-technology.svg",
    "Future-Ready Vision":
      "/illustrations/about-highlight-future-ready-vision.svg",
    "Collaborative Growth":
      "/illustrations/about-highlight-collaborative-growth.svg",
  };

  function getHighlightHoverImage(title: string) {
    return highlightsHoverImages[title] ?? highlightsHoverImages["Purpose-Driven Engineering"];
  }

  const highlights = [
    {
      title: "Purpose-Driven Engineering",
      description:
        "We build meaningful technology solutions focused on solving real business challenges with clarity, efficiency, and measurable impact.",
      icon: "Mission",
    },
    {
      title: "Client-Centric Approach",
      description:
        "Every solution is tailored around client goals, operational needs, and long-term business growth strategies.",
      icon: "Support",
    },
    {
      title: "Transparent Collaboration",
      description:
        "We maintain clear communication, accountability, and transparency throughout every project lifecycle and engagement.",
      icon: "Vision",
    },
    {
      title: "Practical Innovation",
      description:
        "We leverage modern technologies and automation to create solutions that deliver real business value and usability.",
      icon: "Corporate",
    },
    {
      title: "Security & Reliability",
      description:
        "Security, stability, and data protection are embedded into every application, workflow, and digital experience we deliver.",
      icon: "Security",
    },
    {
      title: "Quality Excellence",
      description:
        "We follow rigorous quality standards to ensure scalable, high-performance, and dependable digital solutions.",
      icon: "Financial",
    },
    {
      title: "Scalable Technology",
      description:
        "Our solutions are designed to adapt, scale, and evolve alongside growing business and operational requirements.",
      icon: "Future",
    },
    {
      title: "Future-Ready Vision",
      description:
        "We help organizations embrace digital transformation through intelligent, adaptable, and future-focused technology solutions.",
      icon: "Future",
    },
    {
      title: "Collaborative Growth",
      description:
        "We believe long-term success comes through teamwork, innovation, trusted partnerships, and shared business growth.",
      icon: "Government",
    },
  ];

  return (
    <>
      <AboutSlider />

      <div className="bg-white text-slate-950">
        <section className="bg-white pt-0 pb-6 sm:pt-6 sm:pb-8 lg:py-9 xl:py-12">
          <Container>
            <div className="max-w-5xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                About TechVanta Labs
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 text-balance sm:text-3xl">
                Innovative technology solutions powering smarter business operations
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-slate-600">
                {site.aboutPage.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 grid justify-items-center gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {highlights.map((item, index) => {
                const isLonelyLastRow = highlights.length % 3 === 1 && index === highlights.length - 1;

                return (
                <article
                  key={item.title}
                  className={`group relative w-full max-w-[26rem] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_32px_rgba(37,99,235,0.08)] ${
                    isLonelyLastRow ? "xl:col-span-3" : ""
                  }`}
                >
                  <div
                    className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ backgroundImage: `url(${getHighlightHoverImage(item.title)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/60 to-slate-950/80" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.10),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.22),transparent_55%)]" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-start gap-4">
                      <div className="mobile-card-icon inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/15 group-hover:backdrop-blur-sm">
                        <AboutIcon kind={item.icon} />
                      </div>
                      <h3 className="card-title min-w-0 pt-1 text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-justify text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              )})}
            </div>
          </Container>
        </section>

        <section className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
          <Container>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                How We Work
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                A streamlined approach focused on clarity, efficiency, and reliable delivery
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                We begin by understanding your business goals and challenges, followed by transparent planning,
                structured execution, and continuous support to ensure successful and scalable digital solutions.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {approach.map((item) => (
                <article
                  key={item.title}
                  className="group relative w-full max-w-[24rem] overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_36px_rgba(37,99,235,0.08)] sm:w-[calc(50%-0.5rem)] xl:w-[calc(25%-0.75rem)]"
                >
                  <div
                    className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ backgroundImage: `url(${getApproachHoverImage(item.title)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/60 to-slate-950/80" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.10),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.22),transparent_55%)]" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-start gap-4">
                      <div className="mobile-card-icon inline-flex rounded-xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/15 group-hover:backdrop-blur-sm">
                        <AboutIcon kind={item.icon} />
                      </div>
                      <div className="min-w-0 pt-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="card-title text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

      </div>
    </>
  );
}
