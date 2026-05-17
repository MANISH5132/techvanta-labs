import Image from "next/image";
import type { CSSProperties } from "react";

type SlideOption = {
  label: string;
};

type MobileSliderCardProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  slides: ReadonlyArray<SlideOption>;
  activeIndex: number;
  onSelect: (index: number) => void;
  priority?: boolean;
  clampDescription?: boolean;
  containerClassName?: string;
  descriptionClassName?: string;
};

const twoLineClamp: CSSProperties = {
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: 2,
  overflow: "hidden",
};

export function MobileSliderCard({
  title,
  description,
  image,
  imageAlt,
  slides,
  activeIndex,
  onSelect,
  priority = false,
  clampDescription = true,
  containerClassName,
  descriptionClassName,
}: MobileSliderCardProps) {
  return (
    <div className="mt-6 xl:hidden">
      <div className="border border-slate-300 bg-white px-4 py-4 shadow-none sm:px-5 sm:py-5">
        <div className="relative h-[clamp(240px,28vw,340px)] overflow-hidden bg-slate-100">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority={priority}
            sizes="100vw"
            className="object-cover object-right"
          />
        </div>

        <div
          className={`flex min-h-[108px] flex-col items-center justify-start px-2 py-4 text-center ${
            containerClassName ?? ""
          }`}
        >
          <h2
            style={twoLineClamp}
            className="w-full max-w-[15rem] text-[1.15rem] font-semibold leading-[1.22] tracking-[-0.03em] text-slate-950 sm:max-w-[18rem] sm:text-[1.25rem]"
          >
            {title}
          </h2>
          <p
            style={clampDescription ? twoLineClamp : undefined}
            className={`mt-3 w-full max-w-[15rem] text-[13px] leading-[1.45] text-slate-600 sm:max-w-[18rem] sm:text-[14px] ${
              descriptionClassName ?? ""
            }`}
          >
            {description}
          </p>
        </div>

        <div className="mt-1 flex items-center justify-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.label}
              type="button"
              aria-label={`Switch to ${slide.label}`}
              onClick={() => onSelect(index)}
              className={`h-2 rounded-full transition-all duration-200 ${
                index === activeIndex ? "w-10 bg-slate-950" : "w-2.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
