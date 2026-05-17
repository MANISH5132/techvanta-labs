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

  const valuesHoverImages: Record<string, string> = {
    "Engineering With Purpose":
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    "Transparency That Builds Trust":
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    "Innovation That Stays Practical":
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    "Security at the Core":
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80",
    "Client-Centric Always":
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
    "Quality Without Compromise":
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    "Growth Through Collaboration":
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
  };

  function getValueHoverImage(title: string) {
    return valuesHoverImages[title] ?? valuesHoverImages["Engineering With Purpose"];
  }

  const approachHoverImages: Record<string, string> = {
    Discover:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80",
    Plan:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    Build:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    Test:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80",
    Deploy:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    Optimize:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    Collaborate:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    Evolve:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80",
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

  const reasons = [
    { title: "Experienced & Dedicated Team", description: "Seasoned professionals with ongoing learning and practical delivery discipline.", icon: "Corporate" },
    { title: "Tailored Solutions", description: "No templates. We design around your business requirements and workflows.", icon: "Mission" },
    { title: "Scalable & Reliable Delivery", description: "Structured delivery that supports growth without compromising stability.", icon: "Future" },
    { title: "Client-Centric Support", description: "Responsive support and plain-language communication when you need it.", icon: "Support" },
  ];

  const highlightsHoverImages: Record<string, string> = {
    "Purpose-Driven Engineering":
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    "Transparency That Inspires Confidence":
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    "Practical Innovation":
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    "Security by Design":
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80",
    "Client-First Approach":
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
    "Quality Without Compromise":
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    "Collaborative Growth":
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
  };

  function getHighlightHoverImage(title: string) {
    return highlightsHoverImages[title] ?? highlightsHoverImages["Purpose-Driven Engineering"];
  }

  const highlights = [
    {
      title: "Purpose-Driven Engineering",
      description:
        "Every solution we create begins with understanding real business challenges. We build technology focused on clarity, efficiency, and measurable impact.",
      icon: "Mission",
    },
    {
      title: "Transparency That Inspires Confidence",
      description:
        "From communication to workflows and data management, we maintain transparency that strengthens accountability and builds lasting client trust.",
      icon: "Vision",
    },
    {
      title: "Practical Innovation",
      description:
        "We leverage modern technologies like cloud, automation, analytics, and mobile solutions to solve genuine business problems with practical innovation.",
      icon: "Corporate",
    },
    {
      title: "Security by Design",
      description:
        "Security is embedded into every layer of our solutions to safeguard critical data, business operations, and organizational reputation.",
      icon: "Security",
    },
    {
      title: "Client-First Approach",
      description:
        "Our success is driven by client success. We prioritize responsiveness, collaboration, and long-term partnerships throughout every engagement.",
      icon: "Support",
    },
    {
      title: "Quality Without Compromise",
      description:
        "We maintain high standards of reliability, scalability, and performance across every solution, from enterprise platforms to business applications.",
      icon: "Financial",
    },
    {
      title: "Collaborative Growth",
      description:
        "We believe impactful solutions emerge through teamwork, open communication, and strong collaboration with clients, teams, and communities.",
      icon: "Government",
    },
  ];

  return (
    <>
      <AboutSlider />

      <div className="bg-white text-slate-950">
        <section className="bg-white pt-0 pb-6 sm:pt-6 sm:pb-8 lg:py-10 xl:py-14">
          <Container>
            <div className="max-w-5xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                About TechVanta Labs
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 text-balance sm:text-4xl lg:text-[3.4rem] lg:leading-[1.02] xl:text-[3.65rem]">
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
                    <div className="mobile-card-icon inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/15 group-hover:backdrop-blur-sm">
                      <AboutIcon kind={item.icon} />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                      {item.title}
                    </p>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-justify text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              )})}
            </div>
          </Container>
        </section>

        <section className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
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
                    <div className="mobile-card-icon inline-flex rounded-xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/15 group-hover:backdrop-blur-sm">
                      <AboutIcon kind={item.icon} />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-blue-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                      {item.step}
                    </p>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-[18rem] text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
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

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {values.map((item) => (
                <article
                  key={item.title}
                  className="group relative w-full max-w-[24rem] overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_36px_rgba(37,99,235,0.08)] sm:w-[calc(50%-0.5rem)] xl:w-[calc(33.333%-0.9rem)]"
                >
                  <div
                    className="hover-image-overlay pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-300"
                    style={{ backgroundImage: `url(${getValueHoverImage(item.title)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/55 to-slate-950/75" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.08),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.20),transparent_55%)]" />
                  </div>

                  <div className="relative z-10">
                    <div className="mobile-card-icon inline-flex rounded-xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/15 group-hover:backdrop-blur-sm">
                      <AboutIcon kind={item.icon} />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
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
                  <div className="mobile-card-icon inline-flex rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:ring-blue-600">
                    <AboutIcon kind={item.icon} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-950">{item.title}</h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

      </div>
    </>
  );
}
