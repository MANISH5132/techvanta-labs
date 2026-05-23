import type { Metadata } from "next";
import Image from "next/image";

import { ServicesSlider } from "@/components/services/ServicesSlider";
import { Container } from "@/components/ui/Container";
import { HashFlash } from "@/components/ui/HashFlash";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services | TechVanta Labs",
  description:
    "Custom software, websites, mobile apps, branding, digital marketing, expertise, and support from TechVanta Labs.",
  pathname: "/services",
  keywords: [
    "custom software development",
    "web development",
    "mobile app development",
    "ERP development",
    "CRM development",
    "LMS development",
    "business intelligence",
    "cloud computing",
    "cyber security",
    "digital marketing",
    "branding",
  ],
});

function AccentPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">
      {label}
    </span>
  );
}

const expertiseItems = [
  {
    icon: "BI",
    title: "Business Intelligence",
    description:
      "Dashboards, visual analytics, and reporting that turn raw data into usable insights.",
  },
  {
    icon: "Cloud",
    title: "Cloud Computing",
    description:
      "Secure and scalable cloud environments designed around your operational needs.",
  },
  {
    icon: "Cyber",
    title: "Cyber Security",
    description:
      "Security-focused systems, monitoring, and safeguards that protect data and operations.",
  },
  {
    icon: "Analytics",
    title: "Business Analytics",
    description:
      "Analysis and interpretation that support smarter planning and stronger decisions.",
  },
  {
    icon: "App",
    title: "App Development",
    description:
      "Mobile and web applications built for usability, performance, and long-term value.",
  },
];

function slugifyAnchor(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const serviceHoverImages: Record<string, string> = {
  "Custom Software Development":
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
  "Website Development":
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80",
  "Mobile App Development":
    "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=80",
  "Creative & Branding Services":
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
  "Digital Marketing":
    "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1400&q=80",
};

function getServiceHoverImage(title: string) {
  return serviceHoverImages[title] ?? serviceHoverImages["Custom Software Development"];
}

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
    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80",
};

function getExpertiseHoverImage(title: string) {
  return expertiseHoverImages[title] ?? expertiseHoverImages["Business Intelligence"];
}

const commitmentItems = [
  {
    icon: "Support",
    title: "Rapid Support",
    description:
      "Quick response and reliable assistance to ensure minimal downtime and uninterrupted business operations.",
    details: [
      "Emergency support within one hour",
      "Remote issue resolution assistance",
      "Fast response across communication channels",
      "Dedicated support for critical issues",
    ],
  },
  {
    icon: "Briefcase",
    title: "Business-Driven Approach",
    description:
      "Every solution is designed with a clear focus on business value, efficiency, and measurable outcomes.",
    details: [
      "Goal-oriented technology solutions",
      "Process-focused implementation strategy",
      "Practical and scalable recommendations",
      "Growth-driven digital transformation",
    ],
  },
  {
    icon: "Message",
    title: "Transparent Communication",
    description:
      "We communicate clearly and professionally, ensuring clients always understand the process, updates, and solutions provided.",
    details: [
      "Clear and simple communication",
      "Regular project and support updates",
      "Non-technical explanations when needed",
      "Collaborative and transparent engagement",
    ],
  },
  {
    icon: "Shield",
    title: "Client Satisfaction",
    description:
      "We prioritize long-term relationships by delivering dependable solutions, proactive support, and a seamless client experience.",
    details: [
      "Commitment to service excellence",
      "Reliable and hassle-free support",
      "Long-term technology partnership",
      "Focus on client success and trust",
    ],
  },
];

const reasons = [
  {
    icon: "Team",
    title: "Experienced & Dedicated Team",
    description:
      "Skilled professionals with ongoing learning and practical delivery discipline.",
  },
  {
    icon: "Target",
    title: "Tailored Solutions",
    description:
      "We design around your requirements rather than forcing a template or one-size-fits-all setup.",
  },
  {
    icon: "Scale",
    title: "Scalable & Reliable Delivery",
    description:
      "Our delivery approach is built to support growth, stability, and on-time completion.",
  },
  {
    icon: "Support",
    title: "Client-Centric Support",
    description:
      "Responsive support and clear communication remain part of the experience after launch.",
  },
];

function SectionCard({
  title,
  description,
  icon,
  details,
  hoverImage,
  inverse = false,
}: {
  title: string;
  description: string;
  icon: string;
  details?: string[];
  hoverImage?: string;
  inverse?: boolean;
}) {
  const hasHoverImage = !inverse && Boolean(hoverImage);

  return (
    <article
      className={`group relative overflow-hidden rounded-[1.5rem] border p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 ${
        inverse
          ? "border-slate-200 bg-slate-950 text-white hover:border-blue-400 hover:shadow-[0_24px_60px_rgba(37,99,235,0.26)]"
          : "border-slate-200 bg-white hover:border-blue-200 hover:shadow-[0_24px_60px_rgba(37,99,235,0.18)]"
      }`}
    >
      {hasHoverImage ? (
        <div className="hover-image-overlay pointer-events-none absolute inset-0">
          <Image
            src={hoverImage!}
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 1280px) 380px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/70 via-slate-950/40 to-slate-950/25" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.22),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.18),transparent_60%)] mix-blend-screen" />
        </div>
      ) : null}

      <div className="relative z-10">
        <div className="flex items-center gap-4">
          <div
            className={`inline-flex shrink-0 rounded-2xl p-3 shadow-sm ring-1 ring-inset transition-colors duration-300 [&>svg]:h-6 [&>svg]:w-6 ${
              inverse
                ? "mobile-card-icon bg-white/10 text-slate-300 ring-white/10 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]"
                : "mobile-card-icon bg-white text-blue-700 ring-blue-100 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600"
            }`}
          >
            <SectionIcon kind={icon} />
          </div>
          <h3
            className={`card-title min-w-0 flex-1 transition-colors duration-300 ${
              inverse ? "text-white" : hasHoverImage ? "text-slate-950 group-hover:text-white" : "text-slate-950"
            }`}
          >
            {title}
          </h3>
        </div>
        <p
          className={`mt-4 text-sm leading-7 transition-colors duration-300 ${
            inverse ? "text-slate-300" : hasHoverImage ? "text-slate-600 group-hover:text-slate-200" : "text-slate-600"
          }`}
        >
          {description}
        </p>
        {details?.length ? (
          <ul className="mt-5 space-y-3">
            {details.map((detail) => (
              <li
                key={detail}
                className={`flex gap-3 text-sm leading-6 transition-colors duration-300 ${
                  inverse
                    ? "text-slate-300"
                    : hasHoverImage
                      ? "text-slate-600 group-hover:text-slate-200"
                      : "text-slate-600"
                }`}
              >
                <span
                  className={`mt-2 h-2 w-2 shrink-0 rounded-full transition-colors duration-300 ${
                    inverse
                      ? "bg-blue-500"
                      : hasHoverImage
                        ? "bg-blue-600 group-hover:bg-blue-300"
                        : "bg-blue-600"
                  }`}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">{detail}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

function SectionIcon({ kind }: { kind: string }) {
  const common = "transition-colors duration-300";

  switch (kind) {
    case "BI":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 16V11M12 16V8M16 16v-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M8 17.5h8.8a3 3 0 0 0 .7-5.9 4.5 4.5 0 0 0-8.7-1.2A3.5 3.5 0 0 0 8 17.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Cyber":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3l7 4v5c0 4.8-3.2 8.2-7 9.7-3.8-1.5-7-4.9-7-9.7V7l7-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="m9.5 12 1.8 1.8 3.4-3.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Analytics":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 15l3-3 3 2 4-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "App":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="7" y="3.5" width="10" height="17" rx="2.2" stroke="currentColor" strokeWidth="2" />
          <path d="M10 7h4M11 18h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Support":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3a8.5 8.5 0 0 0-8.5 8.5v3A2.5 2.5 0 0 0 6 17h1v-5H5.7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 3a8.5 8.5 0 0 1 8.5 8.5v3A2.5 2.5 0 0 1 18 17h-1v-5h1.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Briefcase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="4" y="7" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Message":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M6 6h12v8H8.5L6 17V6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 10h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3l7 4v5c0 4.8-3.2 8.2-7 9.7-3.8-1.5-7-4.9-7-9.7V7l7-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case "Team":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="9" cy="9" r="2.3" stroke="currentColor" strokeWidth="2" />
          <circle cx="16.5" cy="10.5" r="1.8" stroke="currentColor" strokeWidth="2" />
          <path d="M4.5 19a4.5 4.5 0 0 1 9 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M13 19a3.8 3.8 0 0 1 7 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Target":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "Scale":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M6 8h12M7 8l-2 4h4l-2-4ZM17 8l-2 4h4l-2-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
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
function ServiceIcon({ kind, className = "" }: { kind: string; className?: string }) {
  const common = `h-6 w-6 transition-colors duration-300 ${className}`.trim();

  switch (kind) {
    case "Code":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M9 18 3 12l6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m15 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 5 11 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Globe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
          <path d="M4 12h16M12 4a12 12 0 0 1 0 16M12 4a12 12 0 0 0 0 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "Mobile":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="7" y="3.5" width="10" height="17" rx="2.2" stroke="currentColor" strokeWidth="2" />
          <path d="M10 7h4M11 18h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Design":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case "Growth":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="m8 15 3-4 3 2 4-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams?: Promise<{ slide?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  return (
    <div className="bg-white text-slate-950">
      <HashFlash />
      <ServicesSlider initialSlide={resolvedSearchParams?.slide} />

      <section className="bg-white pt-0 pb-6 sm:pt-6 sm:pb-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-3xl">
            <AccentPill label={site.servicesPage.eyebrow} />
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {site.servicesPage.title}
            </h2>
            <p className="mt-4 text-base leading-8 text-justify text-slate-600">
              {site.servicesPage.description}
            </p>
            {site.servicesPage.intro.split("\n").map((paragraph) => (
              <p key={paragraph} className="mt-4 text-base leading-8 text-justify text-slate-600">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {site.servicesPage.items.map((item) => (
              <div
                key={item.title}
                id={slugifyAnchor(item.title)}
                className="anchor-target w-full max-w-[24rem] md:w-[calc(50%-0.5rem)] xl:w-[calc(33.333%-0.9rem)]"
              >
                <article className="group relative h-full overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(37,99,235,0.10)]">
                  <div
                    className="hover-image-overlay pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-300"
                    style={{ backgroundImage: `url(${getServiceHoverImage(item.title)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/55 to-slate-950/75" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.08),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.20),transparent_55%)]" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="mobile-card-icon shrink-0 rounded-2xl bg-white p-4 text-blue-700 shadow-sm ring-1 ring-inset ring-blue-100 transition-colors duration-300 [&>svg]:h-6 [&>svg]:w-6 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/15 group-hover:backdrop-blur-sm">
                        <ServiceIcon kind={item.icon} />
                      </div>

                      <h3 className="card-title min-w-0 flex-1 text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {item.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex gap-3 text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
                        >
                          <span className="mt-2 h-2 w-2 rounded-full bg-blue-600 transition-colors duration-300 group-hover:bg-white" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-3xl">
            <AccentPill label="Client Commitment & Support" />
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              What TechVanta Labs stands for
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              At TechVanta Labs, we are committed to delivering reliable technology, transparent communication, proactive support, and long-term partnerships that help businesses grow with confidence and operational excellence.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {commitmentItems.map((item) => (
              <SectionCard
                key={item.title}
                title={item.title}
                description={item.description}
                details={item.details}
                icon={item.icon}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-3xl">
            <AccentPill label="Our Expertise" />
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Technical capabilities that help organizations work smarter.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Our expertise spans analytics, security, cloud, and app development so we can build
              solutions that are secure, insightful, and ready for growth.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:flex xl:flex-wrap xl:justify-center">
            {expertiseItems.map((item) => (
              <div
                key={item.title}
                id={slugifyAnchor(item.title)}
                className="anchor-target w-full xl:w-[380px]"
              >
                <SectionCard
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  hoverImage={getExpertiseHoverImage(item.title)}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-3xl">
            <AccentPill label="Why TechVanta Labs" />
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              What makes our delivery stand out.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              The document emphasizes hands-on support, realistic planning, and work shaped around
              your business goals. That&apos;s the lens we bring to every engagement.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {reasons.map((item) => (
              <SectionCard
                key={item.title}
                title={item.title}
                description={item.description}
                icon={item.icon}
              />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
