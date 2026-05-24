"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

import { site } from "@/data/site";
import { MobileSliderCard } from "@/components/ui/MobileSliderCard";

export function Hero() {
  const slides = site.home.heroSlider.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const activeSlide = slides[activeIndex];

  useEffect(() => {
    let intervalId: number | undefined;

    const start = () => {
      if (intervalId !== undefined) return;
      intervalId = window.setInterval(() => {
        setActiveIndex((current) => (current + 1) % slides.length);
      }, 4000);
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
  }, [slides.length]);

  useEffect(() => {
    let timeout: number | undefined;
    const frame = window.requestAnimationFrame(() => {
      setIsVisible(false);
      timeout = window.setTimeout(() => setIsVisible(true), 35);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      if (timeout !== undefined) {
        window.clearTimeout(timeout);
      }
    };
  }, [activeIndex]);

  return (
    <section className="bg-gradient-to-br from-white via-white to-blue-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10 landscape:py-6">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-600">
            Home
          </p>
          <h1 className="mt-4 hidden text-[clamp(2.125rem,5.1vw,3.825rem)] font-semibold tracking-tight text-slate-950 text-balance sm:block landscape:mt-3 landscape:text-[clamp(1.7rem,3.825vw,2.975rem)]">
            {activeSlide.heading}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600 lg:text-lg">
            We build secure, scalable digital products that help organizations work smarter, move faster, and grow with confidence.
          </p>
        </div>

        <MobileSliderCard
          title={activeSlide.heading}
          description={activeSlide.description}
          image={activeSlide.image}
          imageAlt={activeSlide.imageAlt}
          slides={slides}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          titleClassName="text-[15px] sm:text-[17px]"
          priority
        />

        <div className="mt-6 hidden grid items-center gap-8 xl:grid xl:grid-cols-[220px_minmax(0,1fr)_minmax(320px,380px)] xl:gap-8 landscape:mt-4 landscape:gap-6">
          <aside className="hidden xl:block">
            <div className="relative pl-6">
              <div className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px bg-slate-200" />
              <div className="space-y-5">
                {slides.map((slide, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <button
                      key={slide.label}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="group relative flex w-full items-center gap-4 rounded-2xl px-1 py-1.5 text-left"
                    >
                      <span
                        className={`relative flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-semibold transition-all duration-200 ${
                          isActive
                            ? "border-blue-200 bg-blue-50 text-blue-700"
                            : "border-transparent bg-white text-slate-400 group-hover:border-slate-200"
                        }`}
                      >
                        <span
                          className={`absolute -left-6 h-8 w-0.5 rounded-full transition-all duration-200 ${
                            isActive ? "bg-blue-600" : "bg-transparent"
                          }`}
                        />
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-sm transition-colors duration-200 ${
                          isActive
                            ? "font-semibold text-slate-950"
                            : "font-medium text-slate-500 group-hover:text-slate-700"
                        }`}
                      >
                        {slide.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          <div
            className={`transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
          >
              <div className="relative rounded-2xl border border-blue-100 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_55%,#eef5ff_100%)] shadow-lg">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.12),transparent_28%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:44px_44px] opacity-30" />

              <div className="relative flex min-h-[280px] flex-col justify-between p-4 sm:p-5 landscape:min-h-[220px] landscape:p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
                    {activeSlide.centerTitle}
                  </p>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-blue-100">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1.12fr)_minmax(170px,0.88fr)] landscape:mt-2 landscape:gap-3">
                  <div className="flex h-full flex-col rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm">
                    <p className="text-3xl font-semibold tracking-tight text-slate-950">
                      {activeSlide.centerTitle}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Purpose-built systems designed around business operations, user needs, and long-term scalability.
                    </p>

                    <div className="mt-auto flex items-center gap-3">
                      <div className="h-2 flex-1 rounded-full bg-blue-100">
                        <div
                          className="h-2 rounded-full bg-blue-600 transition-all duration-700"
                          style={{ width: `${76 + activeIndex * 5}%` }}
                        />
                      </div>
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700 ring-1 ring-blue-100">
                        {activeSlide.label}
                      </span>
                    </div>
                  </div>

                  <div className="group relative overflow-hidden rounded-[1.5rem] border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] shadow-sm">
                    <Image
                      src={activeSlide.image}
                      alt={activeSlide.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 170px, (min-width: 640px) 160px, 100vw"
                      className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/65 via-blue-50/25 to-transparent backdrop-blur-[1px]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/35 via-transparent to-transparent" />

                    <div className="relative flex h-full flex-col justify-between p-4">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700 ring-1 ring-blue-100 backdrop-blur-md">
                          Tech View
                        </span>
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-600 shadow-sm" />
                      </div>

                      <div className="rounded-2xl bg-white/70 p-3 shadow-sm ring-1 ring-white/70 backdrop-blur-md">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                          {site.companyInfo.location}
                        </p>
                        <p className="mt-2 text-sm leading-5 text-slate-700">
                          Clean digital environments designed for clarity, speed, and trust.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.label}
                      type="button"
                      aria-label={`Switch to ${slide.label}`}
                      onClick={() => setActiveIndex(index)}
                      className={`h-2.5 rounded-full transition-all duration-200 ${
                        index === activeIndex ? "w-10 bg-blue-600" : "w-2.5 bg-blue-200 hover:bg-blue-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full xl:self-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
              {activeSlide.label}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance sm:text-4xl landscape:mt-1 landscape:text-[1.8rem]">
              {activeSlide.rightTitle}
            </h2>
            <p className="mt-2 text-base leading-7 text-justify text-slate-600">
              {activeSlide.description}
            </p>

            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-sm">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-600" />
                <p className="text-sm leading-7 text-slate-700">
                  Scalable architecture built to support growth without adding unnecessary complexity.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-sm">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-600" />
                <p className="text-sm leading-7 text-slate-700">
                  Clean delivery focused on usability, reliability, and measurable business value.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row landscape:mt-3 landscape:flex-row landscape:gap-2">
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
              >
                Explore Services
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 hover:shadow-md"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
