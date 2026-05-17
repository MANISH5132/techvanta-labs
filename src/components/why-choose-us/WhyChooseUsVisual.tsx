"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { sliderImages } from "@/data/slider-images";

const slides = [
  {
    label: "Team",
    title: "Experienced & Dedicated Team",
    description: "Collaborative people working on practical delivery.",
    image: sliderImages.whyChooseUs.team,
    alt: "Collaborative team discussing a project strategy in a modern workspace",
  },
  {
    label: "Tailored",
    title: "Tailored Solutions",
    description: "Custom thinking shaped around specific business needs.",
    image: sliderImages.whyChooseUs.tailored,
    alt: "Developer planning a custom digital solution on a laptop",
  },
  {
    label: "Scale",
    title: "Scalable & Reliable Delivery",
    description: "Reliable systems that stay ready as the business grows.",
    image: sliderImages.whyChooseUs.scalable,
    alt: "Technology dashboard and infrastructure visuals in a modern office setting",
  },
  {
    label: "Support",
    title: "Client-Centric Support",
    description: "Close support that keeps communication clear and useful.",
    image: sliderImages.whyChooseUs.support,
    alt: "Support team collaborating to help a client with a digital solution",
  },
] as const;

export function WhyChooseUsVisual() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, []);

  const slide = slides[activeIndex];

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-slate-200 bg-white shadow-[0_22px_60px_rgba(15,23,42,0.06)]">
      <div className="relative min-h-[280px] flex-1 sm:min-h-[340px]">
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="object-cover transition-opacity duration-500"
        />
      </div>
      <div className="border-t border-blue-100 bg-white px-5 py-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-600">
          {slide.label}
        </p>
        <p className="mt-2 text-sm font-semibold tracking-tight text-slate-950">{slide.title}</p>
        <p className="mt-1 text-sm leading-7 text-justify text-slate-600">{slide.description}</p>
      </div>
    </div>
  );
}
