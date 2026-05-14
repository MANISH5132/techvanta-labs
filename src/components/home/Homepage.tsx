"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { MobileSliderCard } from "@/components/ui/MobileSliderCard";
import { site } from "@/data/site";
import { sliderImages } from "@/data/slider-images";

type Slide = {
  label: string;
  heading: string;
  title: string;
  rightTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  metric: string;
  metricLabel: string;
};

type Service = {
  title: string;
  description: string;
  icon: "Software" | "Web" | "Platform" | "Analytics" | "Security";
  href: string;
  image?: string;
  imageAlt?: string;
};

type Product = {
  title: string;
  description: string;
  badge: string;
  accent: "blue" | "cyan" | "indigo";
  image: string;
  imageAlt: string;
  fallbackImage?: string;
  hoverDetails?: string[];
};

type Step = {
  title: string;
  description: string;
};

type AboutPoint = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

type Expert = {
  title: string;
  description: string;
  icon: "BI" | "Cloud" | "Cyber" | "Analytics" | "App";
  detail: string;
};

type Proof = {
  number: string;
  title: string;
  description: string;
  icon: "Team" | "Tailored" | "Scale" | "Support";
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  highlight: string;
};

const heroSlides: Slide[] = [
  {
    label: "Strategy",
    heading: "Secure Digital Products Built for Growth",
    title: "A Technology Partner You Can Trust",
    rightTitle: "A Technology Partner You Can Trust",
    description:
      "From discovery to delivery, we design and build secure, scalable software that streamlines operations and strengthens decision-making.",
    image: sliderImages.home.strategy,
    imageAlt: "Modern workspace with sleek screens and software dashboards",
    metric: "4 week",
    metricLabel: "Discovery sprint",
  },
  {
    label: "Engineering",
    heading: "Custom Software That Fits Your Workflow",
    title: "Built Around Your Business",
    rightTitle: "Built Around Your Business",
    description:
      "ERP, CRM, portals, and internal tools—engineered to match how your team works today, with clean UX and dependable performance.",
    image: sliderImages.home.engineering,
    imageAlt: "Developer working with a clean software interface on a laptop",
    metric: "99%",
    metricLabel: "Process clarity",
  },
  {
    label: "Innovation",
    heading: "Premium Web & Mobile Experiences",
    title: "Digital Products That Grow",
    rightTitle: "Digital Products That Grow",
    description:
      "We craft responsive web and mobile products that feel premium, load fast, and convert—built to scale with your business.",
    image: sliderImages.home.innovation,
    imageAlt: "Team collaboration around digital product planning",
    metric: "24/7",
    metricLabel: "Visibility",
  },
  {
    label: "Security",
    heading: "Analytics & Security You Can Rely On",
    title: "Secure, Insightful, Reliable",
    rightTitle: "Secure, Insightful, Reliable",
    description:
      "We combine governance, analytics, and resilient architecture so your data stays protected and your teams stay informed.",
    image: sliderImages.home.security,
    imageAlt: "Analyst reviewing secure data dashboards",
    metric: "Blue",
    metricLabel: "By design",
  },
];

const services: Service[] = [
  {
    title: "Custom Software",
    description: "Purpose-built platforms shaped around the way your team actually works.",
    icon: "Software",
    href: "/services?slide=Software#custom-software-development",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Developer writing custom software on a laptop in a modern workspace",
  },
  {
    title: "Web & Mobile",
    description: "Responsive experiences that feel polished, fast, and easy to trust.",
    icon: "Web",
    href: "/services?slide=Web%20%26%20Mobile#website-development",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Business team working around a digital product interface",
  },
  {
    title: "ERP / CRM / LMS",
    description: "Operational systems that keep data, workflows, and people aligned.",
    icon: "Platform",
    href: "/services?slide=Services#custom-software-development",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Team planning enterprise workflows around a digital platform",
  },
  {
    title: "Business Intelligence",
    description: "Clear dashboards and reporting layers for better day-to-day decisions.",
    icon: "Analytics",
    href: "/services#business-intelligence",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Analytics dashboard on a large display",
  },
  {
    title: "Cloud & Security",
    description: "Safer foundations, better performance, and cleaner scaling paths.",
    icon: "Security",
    href: "/services#cloud-computing",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Cloud infrastructure and secure server hardware in a data center",
  },
];

const products: Product[] = [
  {
    title: "MyMeet",
    description: "Video meetings with smart attendance tracking and exports.",
    badge: "Meetings",
    accent: "indigo",
    image: "/products/mymeet-dashboard.png",
    imageAlt: "MyMeet dashboard screenshot",
    hoverDetails: ["Instant meetings", "Attendance tracking", "Exports & reports", "Live chat + sharing"],
  },
  {
    title: "TicketDesk24",
    description: "AI-powered helpdesk and ticket management for support teams.",
    badge: "Helpdesk",
    accent: "cyan",
    image: "/products/ticketdesk24-dashboard.png",
    imageAlt: "TicketDesk24 dashboard screenshot",
    fallbackImage: "/products/ticketdesk24.svg",
    hoverDetails: ["SLA tracking", "Automation rules", "Team collaboration", "Dashboards & insights"],
  },
  {
    title: "FinEdge",
    description: "Lead management flows designed for financial growth teams.",
    badge: "Finance",
    accent: "cyan",
    image: "/products/finedge-dashboard.png",
    imageAlt: "FinEdge dashboard screenshot",
    fallbackImage: "/products/finedge.svg",
    hoverDetails: ["Lead intake", "Assignments", "Follow-ups", "Reporting"],
  },
  {
    title: "Lekha ERP",
    description: "GST-ready ERP for billing, accounting, inventory, and compliance management.",
    badge: "ERP",
    accent: "indigo",
    image: "/products/lekha-erp-login.png",
    imageAlt: "Lekha ERP login page screenshot",
    fallbackImage: "/products/lekha-erp.svg",
    hoverDetails: ["GST billing", "Inventory & batches", "e-Invoicing / e-way bill", "Accounting & ledgers"],
  },
];

const steps: Step[] = [
  { title: "Discover", description: "Understand goals, users, constraints." },
  { title: "Design", description: "Shape flows, screens, and direction." },
  { title: "Develop", description: "Build reliable features with clean handoff." },
  { title: "Deploy", description: "Ship with confidence and stability checks." },
  { title: "Support", description: "Monitor, improve, and keep momentum." },
];

const aboutPoints: AboutPoint[] = [
  {
    title: "Custom software and enterprise platforms",
    description: "Built to keep delivery clear, practical, and easy for teams to adopt.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Developer planning a custom software platform on a laptop",
  },
  {
    title: "Web and mobile experiences built for real use",
    description: "Interfaces designed to feel polished, intuitive, and fast on any device.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Team reviewing a modern web and mobile product interface",
  },
  {
    title: "Support that stays client-focused",
    description: "Partnership and after-launch support shaped around long-term success.",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Team collaborating on support and delivery planning",
  },
];

const expertise: Expert[] = [
  {
    title: "Business Intelligence",
    description: "Decision layers, reporting views, and executive clarity.",
    icon: "BI",
    detail: "Live metrics and board-ready visibility.",
  },
  {
    title: "Cloud Computing",
    description: "Modern infrastructure built for elasticity and speed.",
    icon: "Cloud",
    detail: "Scalable foundations with low friction.",
  },
  {
    title: "Cyber Security",
    description: "Safer products with practical controls and visibility.",
    icon: "Cyber",
    detail: "Protection without slowing teams down.",
  },
  {
    title: "Business Analytics",
    description: "Sharper insight from cleaner data and better models.",
    icon: "Analytics",
    detail: "Trend spotting and performance tracking.",
  },
  {
    title: "App Development",
    description: "Mobile-first experiences with polished product flow.",
    icon: "App",
    detail: "Native-feel experiences with premium finish.",
  },
];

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

const proofs: Proof[] = [
  {
    number: "01",
    title: "Experienced Team",
    description: "Senior-led delivery with product, design, and engineering thinking.",
    icon: "Team",
  },
  {
    number: "02",
    title: "Tailored Solutions",
    description: "Roadmaps and interfaces shaped around the client, not the template.",
    icon: "Tailored",
  },
  {
    number: "03",
    title: "Scalable Delivery",
    description: "Systems and code that stay steady as scope and users grow.",
    icon: "Scale",
  },
  {
    number: "04",
    title: "Client-Centric Support",
    description: "Clear communication and dependable after-launch partnership.",
    icon: "Support",
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "TechVanta Labs felt like an extension of our team. Clear communication, thoughtful UX, and delivery we could rely on.",
    name: "Operations Lead",
    role: "Operations",
    company: "Services Company",
    highlight: "Reliable delivery",
  },
  {
    quote:
      "They translated messy requirements into a clean, secure platform. The build quality and attention to detail was genuinely premium.",
    name: "Founder",
    role: "Founder",
    company: "Growing Startup",
    highlight: "Secure platform build",
  },
  {
    quote:
      "We finally have dashboards leadership trusts. The insights are clear, and the system performs smoothly even with daily usage.",
    name: "Product Manager",
    role: "Product",
    company: "B2B Team",
    highlight: "BI & dashboards",
  },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <div
      className={`reveal-enter ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-blue-600">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
        {description}
      </p>
    </div>
  );
}

function HeroIcon({ kind }: { kind: Service["icon"] }) {
  const common = "h-6 w-6 text-slate-500 transition-colors duration-200 group-hover:text-white";

  switch (kind) {
    case "Software":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="4" y="5" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 9h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 13h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Web":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 12h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 4c2.5 2.7 3.9 5.1 3.9 8s-1.4 5.3-3.9 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 4c-2.5 2.7-3.9 5.1-3.9 8s1.4 5.3 3.9 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Platform":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M4 8.5 12 4l8 4.5-8 4.5-8-4.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M4 15.5 12 20l8-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M4 12 12 16.5 20 12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "Analytics":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 16l3-4 3 2 4-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Security":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12 3 5.8 5.2v5.1c0 4.3 2.9 8.1 6.2 9.7 3.3-1.6 6.2-5.4 6.2-9.7V5.2L12 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="m9.5 12 1.8 1.8 3.4-3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

function ExpertIcon({ kind }: { kind: Expert["icon"] }) {
  const common = "h-6 w-6 text-slate-500 transition-colors duration-200 group-hover:text-white";

  switch (kind) {
    case "BI":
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
    case "Cyber":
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

function ProofIcon({ kind }: { kind: Proof["icon"] }) {
  const common = "h-5 w-5 text-slate-500 transition-colors duration-200 group-hover:text-white";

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
      return null;
  }
}

function accentClasses(accent: Product["accent"]) {
  switch (accent) {
    case "cyan":
      return {
        shell: "from-cyan-50 via-white to-blue-50",
        ring: "ring-cyan-100",
        glow: "from-cyan-500/20 to-blue-500/10",
        badge: "bg-cyan-600",
      };
    case "indigo":
      return {
        shell: "from-indigo-50 via-white to-slate-50",
        ring: "ring-indigo-100",
        glow: "from-indigo-500/20 to-blue-500/10",
        badge: "bg-indigo-600",
      };
    default:
      return {
        shell: "from-blue-50 via-white to-slate-50",
        ring: "ring-blue-100",
        glow: "from-blue-500/20 to-cyan-500/10",
        badge: "bg-blue-600",
      };
  }
}

function slugifyAnchor(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function ProductPreview({ product, variant = "desktop" }: { product: Product; variant?: "desktop" | "mobile" }) {
  const accent = accentClasses(product.accent);
  const productHref = `/products?highlight=${encodeURIComponent(slugifyAnchor(product.title))}`;
  const [resolvedImageSrc, setResolvedImageSrc] = useState(product.image);

  return (
    <>
      <Link href={productHref} scroll={false} className="block h-full md:hidden">
        <article
          className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] border border-blue-100 bg-gradient-to-br ${accent.shell} p-5 shadow-[0_18px_50px_rgba(37,99,235,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_70px_rgba(37,99,235,0.14)] ${
            variant === "mobile" ? "w-[82vw] max-w-[330px] shrink-0 snap-center" : ""
          }`}
        >
          <div
            className="hover-image-overlay pointer-events-none absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
            style={{ backgroundImage: `url(${resolvedImageSrc})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/55 to-slate-950/75" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.08),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.20),transparent_55%)]" />
          </div>
          <div className={`absolute inset-0 bg-gradient-to-br ${accent.glow} opacity-60`} />
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-200/25 blur-3xl transition-transform duration-300 group-hover:scale-110" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:backdrop-blur-sm">
                {product.badge}
              </span>
              <span className="text-blue-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white" aria-hidden="true">
                →
              </span>
            </div>

            <div className="mt-5 flex-1">
              <h3 className="text-[1.15rem] font-semibold tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                {product.title}
              </h3>
              <p className="mt-2 max-w-[16rem] text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                {product.description}
              </p>

              {product.hoverDetails?.length ? (
                <div className="mt-4 max-w-[18rem] translate-y-2 rounded-2xl bg-white/70 px-4 py-3 opacity-0 shadow-sm backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-hover:bg-slate-950/45 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:bg-slate-950/45">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-700 transition-colors duration-300 group-hover:text-white/80 group-focus-within:text-white/80">
                    Highlights
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {product.hoverDetails.slice(0, 3).map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-700/70 transition-colors duration-300 group-hover:bg-white/85 group-focus-within:bg-white/85" />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-700 transition-colors duration-300 group-hover:text-white group-focus-within:text-white">
                          {line}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="mt-4 h-32 overflow-hidden rounded-[18px] border border-blue-100 bg-white shadow-sm transition-colors duration-300 group-hover:border-transparent group-hover:bg-transparent group-focus-within:border-transparent group-focus-within:bg-transparent">
              <div className="relative h-full w-full">
                <Image
                  src={resolvedImageSrc}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 767px) 50vw, 33vw"
                  className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-0 group-focus-within:scale-105 group-focus-within:opacity-0"
                  onError={() => {
                    if (product.fallbackImage && resolvedImageSrc !== product.fallbackImage) {
                      setResolvedImageSrc(product.fallbackImage);
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-blue-950/10 to-transparent" />

                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100">
                  <div className="w-full rounded-2xl bg-slate-950/70 px-4 py-3 shadow-[0_18px_40px_rgba(2,6,23,0.45)] backdrop-blur-md">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/80">
                      Highlights
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {(product.hoverDetails ?? []).slice(0, 3).map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/85" />
                          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                            {line}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              View Product <span aria-hidden="true">→</span>
            </span>
          </div>
        </article>
      </Link>

      <Link href={productHref} scroll={false} className="hidden h-full md:block">
        <article
          className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br ${accent.shell} p-6 shadow-[0_18px_50px_rgba(37,99,235,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_70px_rgba(37,99,235,0.14)]`}
        >
          <div
            className="hover-image-overlay pointer-events-none absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
            style={{ backgroundImage: `url(${resolvedImageSrc})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/55 to-slate-950/75" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.08),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.20),transparent_55%)]" />
          </div>
          <div className={`absolute inset-0 bg-gradient-to-br ${accent.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-200/25 blur-3xl transition-transform duration-300 group-hover:scale-110" />

          <div className="relative flex h-full flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-700 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:backdrop-blur-sm">
                  {product.badge}
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                  {product.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                  {product.description}
                </p>

                {product.hoverDetails?.length ? (
                  <div className="mt-5 max-w-[22rem] translate-y-2 rounded-2xl bg-white/70 px-4 py-3 opacity-0 shadow-sm backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-hover:bg-slate-950/45 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:bg-slate-950/45">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-700 transition-colors duration-300 group-hover:text-white/80 group-focus-within:text-white/80">
                      Highlights
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {product.hoverDetails.slice(0, 4).map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-700/70 transition-colors duration-300 group-hover:bg-white/85 group-focus-within:bg-white/85" />
                          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-700 transition-colors duration-300 group-hover:text-white group-focus-within:text-white">
                            {line}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm transition-colors duration-300 group-hover:border-transparent group-hover:bg-transparent group-focus-within:border-transparent group-focus-within:bg-transparent">
              <div className="relative h-40">
                <Image
                  src={resolvedImageSrc}
                  alt={product.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-0 group-focus-within:scale-105 group-focus-within:opacity-0"
                  onError={() => {
                    if (product.fallbackImage && resolvedImageSrc !== product.fallbackImage) {
                      setResolvedImageSrc(product.fallbackImage);
                    }
                  }}
                />

                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-5 opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                  <div className="w-full rounded-2xl bg-slate-950/70 px-5 py-4 shadow-[0_18px_40px_rgba(2,6,23,0.45)] backdrop-blur-md">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/80">
                      Highlights
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {(product.hoverDetails ?? []).slice(0, 4).map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/85" />
                          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                            {line}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              View Product <span aria-hidden="true">→</span>
            </span>
          </div>
        </article>
      </Link>
    </>
  );
}

export function Homepage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeAboutIndex, setActiveAboutIndex] = useState(0);
  const mobileProductsScrollRef = useRef<HTMLDivElement>(null);
  const productsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let intervalId: number | undefined;

    const start = () => {
      if (intervalId !== undefined) return;
      intervalId = window.setInterval(() => {
        setActiveIndex((current) => (current + 1) % heroSlides.length);
      }, 5000);
    };

    const stop = () => {
      if (intervalId === undefined) return;
      window.clearInterval(intervalId);
      intervalId = undefined;
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") stop();
      else start();
    };

    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange, { passive: true });

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stop();
    };
  }, []);

  const slide = heroSlides[activeIndex];
  const shell = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

  useEffect(() => {
    const makeAutoScroller = (node: HTMLDivElement, cardsPerStep: number) => {
      let intervalId: number | undefined;

      const getStep = () => {
        const firstCard = node.firstElementChild as HTMLElement | null;
        if (!firstCard) return Math.max(240, Math.floor(node.clientWidth * 0.85));

        const styles = window.getComputedStyle(node);
        const gapValue = styles.columnGap || styles.gap;
        const gap = Number.parseFloat(gapValue) || 0;
        const cardWidth = firstCard.getBoundingClientRect().width;

        return Math.max(240, Math.floor((cardWidth + gap) * cardsPerStep));
      };

      const tick = () => {
        const step = getStep();
        const maxLeft = node.scrollWidth - node.clientWidth;

        if (maxLeft <= 0) return;
        const currentLeft = node.scrollLeft;
        if (currentLeft >= maxLeft - 2) {
          node.scrollTo({ left: 0, behavior: "smooth" });
          return;
        }

        const remaining = maxLeft - currentLeft;
        const delta = Math.min(step, remaining);
        node.scrollBy({ left: delta, behavior: "smooth" });
      };

      const start = () => {
        if (intervalId !== undefined) return;
        intervalId = window.setInterval(tick, 3800);
      };

      const stop = () => {
        if (intervalId === undefined) return;
        window.clearInterval(intervalId);
        intervalId = undefined;
      };

      const onVisibilityChange = () => {
        if (document.visibilityState === "hidden") stop();
        else start();
      };

      const onEnter = () => stop();
      const onLeave = () => start();

      onVisibilityChange();
      document.addEventListener("visibilitychange", onVisibilityChange, { passive: true });
      node.addEventListener("mouseenter", onEnter, { passive: true });
      node.addEventListener("mouseleave", onLeave, { passive: true });
      node.addEventListener("focusin", onEnter, { passive: true });
      node.addEventListener("focusout", onLeave, { passive: true });
      node.addEventListener("pointerdown", onEnter, { passive: true });
      node.addEventListener("pointerup", onLeave, { passive: true });
      node.addEventListener("touchstart", onEnter, { passive: true });
      node.addEventListener("touchend", onLeave, { passive: true });

      return () => {
        document.removeEventListener("visibilitychange", onVisibilityChange);
        node.removeEventListener("mouseenter", onEnter);
        node.removeEventListener("mouseleave", onLeave);
        node.removeEventListener("focusin", onEnter);
        node.removeEventListener("focusout", onLeave);
        node.removeEventListener("pointerdown", onEnter);
        node.removeEventListener("pointerup", onLeave);
        node.removeEventListener("touchstart", onEnter);
        node.removeEventListener("touchend", onLeave);
        stop();
      };
    };

    const cleanups: Array<() => void> = [];
    if (mobileProductsScrollRef.current) cleanups.push(makeAutoScroller(mobileProductsScrollRef.current, 2));
    if (productsScrollRef.current) cleanups.push(makeAutoScroller(productsScrollRef.current, 3));

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  const scrollProductsBy = (direction: "left" | "right") => {
    const node = productsScrollRef.current;
    if (!node) return;

    const delta = Math.max(360, Math.floor(node.clientWidth * 0.9));
    node.scrollBy({ left: direction === "left" ? -delta : delta, behavior: "smooth" });
  };

  return (
    <div className="bg-white text-slate-950">
      <section className="relative overflow-hidden bg-white pt-2 pb-4 sm:pt-6 sm:pb-10 lg:pt-4 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-8 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl animate-blob" />
          <div className="absolute right-0 top-16 h-72 w-72 rounded-full bg-cyan-300/15 blur-3xl animate-blob [animation-delay:-4s]" />
        </div>

        <div className={`${shell} relative`}>
          <Reveal>
            <div className="max-w-5xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-blue-700 shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                Home
              </div>
              <h1 className="mt-6 hidden text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-tight text-slate-950 text-balance sm:block landscape:mt-4 landscape:text-[clamp(2rem,4.5vw,3.5rem)]">
                {slide.heading}
              </h1>
            </div>
          </Reveal>

          <MobileSliderCard
            title={slide.heading}
            description={slide.description}
            image={slide.image}
            imageAlt={slide.imageAlt}
            slides={heroSlides}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            priority
          />

          <div className="mt-8 hidden grid items-center gap-10 xl:grid lg:grid-cols-[220px_minmax(0,1fr)_minmax(320px,380px)] landscape:mt-5 landscape:gap-6">
            <Reveal className="relative hidden xl:block">
              <div className="absolute left-7 top-3 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-blue-200 via-blue-400 to-blue-200" />
              <div className="space-y-4">
                {heroSlides.map((item, index) => {
                  const active = index === activeIndex;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="group flex w-full items-center gap-4 text-left"
                    >
                      <span
                        className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-300 ${
                          active
                            ? "border-blue-200 bg-blue-50 text-blue-700 shadow-sm"
                            : "border-slate-200 bg-white text-slate-400 group-hover:border-blue-100"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-sm tracking-tight transition-colors duration-300 ${
                          active ? "font-semibold text-slate-950" : "font-medium text-slate-500"
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-[0_24px_70px_rgba(37,99,235,0.14)]">
                <div className="relative min-h-[280px] sm:min-h-[336px] landscape:min-h-[220px]">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                  {slide.label}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 text-balance sm:text-4xl">
                  {slide.rightTitle}
                </h2>
                <p className="mt-4 line-clamp-2 text-base leading-7 text-slate-600">
                  {slide.description}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row landscape:mt-4 landscape:flex-row">
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(37,99,235,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
                  >
                    Explore Solutions <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-white px-7 py-4 text-sm font-semibold text-slate-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
                  >
                    Schedule a Call
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white pt-0 pb-6 sm:pt-6 sm:pb-8 lg:py-10 xl:py-14">
        <div className={shell}>
          <Reveal>
            <SectionLabel
              eyebrow={site.home.servicesPreview.eyebrow}
              title={site.home.servicesPreview.title}
              description={site.home.servicesPreview.description}
            />
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 60} className="h-full">
                <Link
                  href={service.href}
                  className="block h-full rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
                >
                  <article className="group flex h-full flex-col rounded-[24px] border border-blue-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(37,99,235,0.12)]">
                    <div className="flex items-center justify-between">
                      <div className="mobile-card-icon rounded-2xl border border-blue-100 bg-white p-3 shadow-sm transition-colors duration-300 group-hover:border-blue-600 group-hover:bg-blue-600">
                        <HeroIcon kind={service.icon} />
                      </div>
                      <span className="text-blue-600 transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-950">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
                    {service.image ? (
                      <div className="mt-4 overflow-hidden rounded-xl border border-blue-100">
                        <div className="relative h-24">
                          <Image
                            src={service.image}
                            alt={service.imageAlt ?? service.title}
                            fill
                            sizes="(min-width: 1280px) 20vw, 50vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-blue-950/10 to-transparent" />
                        </div>
                      </div>
                    ) : null}
                  </article>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
        <div className={shell}>
          <Reveal>
            <div className="max-w-2xl">
              <SectionLabel
                eyebrow={site.home.productsPreview.eyebrow}
                title="Clean product cards with a light SaaS feel."
                description={site.home.productsPreview.description}
              />
            </div>
          </Reveal>

          <div className="mt-8 md:hidden">
            <div
              ref={mobileProductsScrollRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pr-1"
            >
              {products.map((product, index) => (
                <Reveal key={product.title} delay={index * 80} className="shrink-0">
                  <ProductPreview product={product} variant="mobile" />
                </Reveal>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between px-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                Swipe to browse
              </p>
              <div className="flex gap-1.5">
                {products.map((product) => (
                  <span key={product.title} className="h-1.5 w-6 rounded-full bg-slate-200" />
                ))}
              </div>
            </div>

            <Link
              href="/products"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[16px] border border-slate-800 bg-[#07162e] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(15,23,42,0.16)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore More <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-8 hidden md:block">
            <div className="relative">
              <div
                ref={productsScrollRef}
                className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 pr-1"
              >
                {products.map((product, index) => (
                  <Reveal key={product.title} delay={index * 80} className="w-[360px] shrink-0 snap-start">
                    <ProductPreview product={product} />
                  </Reveal>
                ))}
              </div>

              <button
                type="button"
                aria-label="Scroll products left"
                onClick={() => scrollProductsBy("left")}
                className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white/90 text-slate-700 shadow-sm backdrop-blur transition-all duration-200 hover:border-blue-200 hover:text-blue-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 lg:inline-flex"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                aria-label="Scroll products right"
                onClick={() => scrollProductsBy("right")}
                className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white/90 text-slate-700 shadow-sm backdrop-blur transition-all duration-200 hover:border-blue-200 hover:text-blue-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 lg:inline-flex"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
        <div className={shell}>
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
              <div>
                <SectionLabel
                  eyebrow={site.home.aboutPreview.eyebrow}
                  title={site.home.aboutPreview.title}
                  description={site.home.aboutPreview.description}
                />

                <div className="mt-7">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {aboutPoints.map((point, index) => (
                      <div
                        key={point.title}
                        className={`flex items-start gap-4 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 ${
                          index === 2 ? "sm:col-span-2" : ""
                        }`}
                        onMouseEnter={() => setActiveAboutIndex(index)}
                        onFocus={() => setActiveAboutIndex(index)}
                        tabIndex={0}
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-sm">
                          0{index + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold leading-6 text-slate-950">{point.title}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-600">
                            {point.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="h-full overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-[0_22px_60px_rgba(37,99,235,0.10)]">
                <div className="relative h-full min-h-[340px]">
                  {aboutPoints.map((point, index) => (
                    <Image
                      key={point.title}
                      src={point.image}
                      alt={point.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className={`object-cover transition-all duration-500 ${
                        index === activeAboutIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
                      }`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.04)_0%,rgba(15,23,42,0)_40%,rgba(15,23,42,0.16)_100%)]" />
                  <div className="absolute bottom-5 left-1/2 w-[min(100%-2.5rem,28rem)] -translate-x-1/2 rounded-2xl border border-white/40 bg-white/90 px-4 py-3 text-center shadow-[0_18px_40px_rgba(15,23,42,0.16)] backdrop-blur">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                      {aboutPoints[activeAboutIndex].title}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-6 text-slate-950">
                      {aboutPoints[activeAboutIndex].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
        <div className={shell}>
          <Reveal>
            <SectionLabel
              eyebrow="Process"
              title="A compact timeline that reads cleanly on every screen."
              description="Horizontal on desktop, vertical on mobile, with crisp connectors and no dead space."
            />
          </Reveal>

          <div className="relative mt-8">
            <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-blue-200 via-blue-500 to-blue-200 md:hidden" />
            <div className="absolute left-0 top-8 hidden h-px w-full bg-gradient-to-r from-blue-200 via-blue-500 to-blue-200 lg:block" />

            <div className="grid gap-4 lg:grid-cols-5">
              {steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 70}>
                  <article className="group relative rounded-[24px] border border-blue-100 bg-white p-5 pl-14 shadow-sm transition-all duration-300 hover:-translate-y-1 lg:pl-5">
                    <div className="mobile-card-icon absolute left-3 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-blue-200 bg-white text-xs font-semibold text-blue-700 shadow-sm transition-colors duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white lg:static lg:mb-4 lg:h-10 lg:w-10">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <p className="text-lg font-semibold text-slate-950">{step.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="expertise" className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
        <div className={shell}>
          <Reveal>
            <SectionLabel
              eyebrow={site.expertisePage.eyebrow}
              title={site.expertisePage.title}
              description={site.expertisePage.description}
            />
          </Reveal>

          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {expertise.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 70}
                className="w-full md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)] max-w-[24rem]"
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)]">
                  <div
                    className="hover-image-overlay pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-300"
                    style={{ backgroundImage: `url(${getExpertiseHoverImage(item.title)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/55 to-slate-950/75" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.08),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.20),transparent_55%)]" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <div className="mobile-card-icon rounded-2xl border border-blue-100 bg-blue-50 p-3 shadow-sm transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/10 group-hover:text-white group-hover:backdrop-blur-sm">
                        <ExpertIcon kind={item.icon} />
                      </div>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 grid gap-3">
                    <div className="flex items-center justify-between rounded-2xl bg-blue-50 px-4 py-3 transition-colors duration-300 group-hover:bg-slate-950/45 group-hover:backdrop-blur-md">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-700 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                        {item.detail}
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full bg-blue-600 transition-colors duration-300 group-hover:bg-white" />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
        <div className={shell}>
          <Reveal>
            <SectionLabel
              eyebrow={site.home.whyChooseUsPreview.eyebrow}
              title={site.home.whyChooseUsPreview.title}
              description={site.home.whyChooseUsPreview.description}
            />
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {proofs.map((proof, index) => (
              <Reveal key={proof.title} delay={index * 70}>
                <article className="group flex h-full flex-col rounded-[24px] border border-blue-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(37,99,235,0.12)]">
                  <div className="flex items-center justify-between">
                    <div className="mobile-card-icon rounded-2xl border border-blue-100 bg-white p-3 shadow-sm transition-colors duration-300 group-hover:border-blue-600 group-hover:bg-blue-600">
                      <ProofIcon kind={proof.icon} />
                    </div>
                    <span className="rounded-2xl px-3 py-1 text-4xl font-semibold tracking-tight text-blue-100 transition-all duration-300 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:shadow-[0_0_0_6px_rgba(37,99,235,0.08)]">
                      {proof.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-950">{proof.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{proof.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
        <div className={shell}>
          <Reveal>
            <SectionLabel
              eyebrow="Testimonials"
              title="Trusted by teams that care about quality"
              description="A calm, senior-led build process—designed to earn trust through clarity, craftsmanship, and delivery."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={`${item.company}-${item.highlight}`} delay={index * 70} className="h-full">
                <article className="group flex h-full flex-col rounded-[24px] border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(37,99,235,0.12)]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-100">
                      {item.highlight}
                    </span>
                    <div className="flex items-center gap-1 text-blue-600">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <svg
                          key={starIndex}
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="h-4 w-4 fill-current"
                        >
                          <path d="M12 17.3 6.2 20.6l1.1-6.6-4.8-4.6 6.7-1L12 2l2.8 6.4 6.7 1-4.8 4.6 1.1 6.6z" />
                        </svg>
                      ))}
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    “{item.quote}”
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-blue-100 pt-4">
                    <div>
                      <p className="text-sm font-semibold tracking-tight text-slate-950">{item.name}</p>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {item.role} · {item.company}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-blue-100 bg-white shadow-sm">
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-blue-600">
                        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
                        <g fill="none" stroke="currentColor" strokeWidth="1.6">
                          <ellipse cx="12" cy="12" rx="8.6" ry="3.6" />
                          <ellipse cx="12" cy="12" rx="8.6" ry="3.6" transform="rotate(60 12 12)" />
                          <ellipse cx="12" cy="12" rx="8.6" ry="3.6" transform="rotate(120 12 12)" />
                        </g>
                      </svg>
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-6 sm:py-8 lg:py-10 xl:py-14">
        <div className={shell}>
          <Reveal>
            <div className="overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#0b57d0_0%,#1664e4_45%,#2d7ff9_100%)] p-6 text-white shadow-[0_24px_80px_rgba(37,99,235,0.28)] lg:p-8">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/80">Ready to move</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Ready to build technology that grows with your business?
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85">
                    Let’s turn the next product, platform, or workflow into something cleaner, more premium, and easier to scale.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-blue-700"
                  >
                    Contact Us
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
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-blue-700"
                  >
                    Explore Services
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
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
