"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";

import { MobileSliderCard } from "@/components/ui/MobileSliderCard";
import { sliderImages } from "@/data/slider-images";

function Reveal({ children }: { children: ReactNode }) {
  return <div className="reveal-enter">{children}</div>;
}

type Slide = {
  label: string;
  heading: string;
  rightTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
};

const slides: Slide[] = [
  {
    label: "Digital Services",
    heading: "Digital Services",
    rightTitle: "Digital Services",
    description:
      "End-to-end digital solutions designed to enhance business growth, visibility, and operational efficiency.",
    image: sliderImages.services.overview,
    imageAlt: "Team reviewing digital service strategy and performance dashboards",
    imageClassName: "object-cover",
  },
  {
    label: "Custom Development",
    heading: "Custom Development",
    rightTitle: "Custom Development",
    description:
      "Scalable web and desktop software tailored to streamline workflows and support business operations.",
    image: sliderImages.services.software,
    imageAlt: "Developer building a custom software solution on a laptop",
    imageClassName: "object-cover",
  },
  {
    label: "Web & Apps",
    heading: "Web & Apps",
    rightTitle: "Web & Apps",
    description:
      "Modern websites and mobile applications built for performance, engagement, and seamless user experiences.",
    image: sliderImages.services.webMobile,
    imageAlt: "Team collaborating on a website and app interface design",
    imageClassName: "object-cover",
  },
  {
    label: "Creative Branding",
    heading: "Creative Branding",
    rightTitle: "Creative Branding",
    description:
      "Professional branding and design solutions that strengthen business identity across digital and offline platforms.",
    image: sliderImages.services.branding,
    imageAlt: "Designer working on brand identity and visual design assets",
    imageClassName: "object-cover",
  },
  {
    label: "Digital Marketing",
    heading: "Digital Marketing",
    rightTitle: "Digital Marketing",
    description:
      "Strategic marketing solutions focused on increasing reach, generating leads, and driving customer engagement.",
    image: sliderImages.services.marketing,
    imageAlt: "Team analyzing digital marketing performance and lead generation strategy",
    imageClassName: "object-cover",
  },
];

export function ServicesSlider({ initialSlide }: { initialSlide?: string }) {
  // Note: `initialSlide` is passed from the `/services` route `searchParams`
  // to avoid using `useSearchParams()` (which requires a Suspense boundary).
  const [activeIndex, setActiveIndex] = useState(() => {
    if (!initialSlide) return 0;
    const index = slides.findIndex((item) => item.label.toLowerCase() === initialSlide.toLowerCase());
    return index >= 0 ? index : 0;
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const safeIndex = activeIndex >= slides.length ? 0 : activeIndex;
  const slide = slides[safeIndex] ?? slides[0];
  const slideImageClassName = slide.imageClassName ?? "object-cover";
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
                Services
              </div>
              <h1 className="mt-6 hidden text-[clamp(2.125rem,5.1vw,3.825rem)] font-semibold leading-[0.95] tracking-tight text-slate-950 text-balance sm:block landscape:mt-4 landscape:text-[clamp(1.7rem,3.825vw,2.975rem)]">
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
            titleClassName="text-[15px] sm:text-[17px]"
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
                    className={slideImageClassName}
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
                <p className="mt-4 text-base leading-7 text-justify text-slate-600">
                  {slide.description}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </section>
  );
}
