"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

import { MobileSliderCard } from "@/components/ui/MobileSliderCard";
import { triggerFlash } from "@/components/ui/HashFlash";
import { sliderImages } from "@/data/slider-images";

function Reveal({ children }: { children: ReactNode }) {
  return <div className="reveal-enter">{children}</div>;
}

function slugifyAnchor(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

type Slide = {
  label: string;
  heading: string;
  rightTitle: string;
  description: string;
  image: string;
  imageAlt: string;
};

const slides: Slide[] = [
  {
    label: "MyMeet",
    heading: "Video Meetings with Smart Attendance",
    rightTitle: "MyMeet for Teams and Educators",
    description:
      "Host HD video meetings, stream live, and track attendance automatically in one platform.",
    image: sliderImages.products.mymeet,
    imageAlt: "Online video meeting with participants and a shared screen",
  },
  {
    label: "TicketDesk24",
    heading: "AI-Powered Helpdesk & Ticketing",
    rightTitle: "TicketDesk24 for Support Operations",
    description:
      "A modern helpdesk platform with SLAs, automation, and dashboards for faster resolution.",
    image: sliderImages.products.ticketDesk24,
    imageAlt: "Support team using a helpdesk dashboard and customer messages",
  },
  {
    label: "FinEdge",
    heading: "Financial Services Lead Management",
    rightTitle: "FinEdge for Lead Follow-Up and Oversight",
    description:
      "FinEdge keeps lead intake, assignment, and follow-up in one place for faster response.",
    image: sliderImages.products.finedge,
    imageAlt: "Financial team reviewing lead management data on a dashboard",
  },
  {
    label: "Civica Core",
    heading: "Integrated Government ERP System",
    rightTitle: "Civica Core for Public-Sector Operations",
    description:
      "Civica Core digitizes administrative workflows with a unified platform for better coordination.",
    image: sliderImages.products.civicaCore,
    imageAlt: "Government-style operations team collaborating around a digital dashboard",
  },
  {
    label: "Support",
    heading: "Client Commitment & Support",
    rightTitle: "Support That Stays Practical",
    description:
      "Quick response, clear communication, and a business-first approach keep delivery dependable.",
    image: sliderImages.products.support,
    imageAlt: "Team collaboration around product delivery and client support",
  },
];

export function ProductsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const currentSlide = slides[activeIndex];
    if (!currentSlide) return;
    triggerFlash(slugifyAnchor(currentSlide.label));
  }, [activeIndex]);

  const slide = slides[activeIndex] ?? slides[0];
  const safeIndex = activeIndex >= slides.length ? 0 : activeIndex;
  const shell = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

  return (
    <section className="bg-white text-slate-950">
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
                Products
              </div>
              <h1 className="mt-6 hidden text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-tight text-slate-950 text-balance sm:block landscape:mt-4 landscape:text-[clamp(2rem,4.5vw,3.5rem)]">
                {slide.heading}
              </h1>
            </div>
          </Reveal>

          <div className="hidden">
            {slides.map((item, index) => {
              const active = index === safeIndex;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] transition-all duration-300 ${
                    active
                      ? "bg-blue-600 text-white shadow-sm"
                      : "border border-blue-100 bg-white text-slate-500"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")} {item.label}
                </button>
              );
            })}
          </div>

          <MobileSliderCard
            title={slide.heading}
            description={slide.description}
            image={slide.image}
            imageAlt={slide.imageAlt}
            slides={slides}
            activeIndex={safeIndex}
            onSelect={setActiveIndex}
          />

          <div className="mt-8 hidden grid items-center gap-10 xl:grid lg:grid-cols-[220px_minmax(0,1fr)_minmax(320px,380px)] landscape:mt-5 landscape:gap-6">
            <Reveal>
              <div className="relative hidden xl:block">
              <div className="absolute left-7 top-3 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-blue-200 via-blue-400 to-blue-200" />
              <div className="space-y-4">
                {slides.map((item, index) => {
                  const active = index === safeIndex;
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
                        <span
                          className={`absolute -left-7 h-3 w-3 rounded-full transition-all duration-300 ${
                            active ? "bg-blue-600 shadow-[0_0_0_6px_rgba(59,130,246,0.12)]" : "bg-slate-300"
                          }`}
                        />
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
              </div>
            </Reveal>

            <Reveal>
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

            <Reveal>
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
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(37,99,235,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700"
                  >
                    Explore Services <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-white px-7 py-4 text-sm font-semibold text-slate-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </section>
  );
}
