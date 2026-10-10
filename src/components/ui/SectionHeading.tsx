import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  descriptionClassName?: string;
  titleClassName?: string;
  eyebrowClassName?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  descriptionClassName,
  titleClassName,
  eyebrowClassName,
  className,
}: SectionHeadingProps) {
  return (
    <div className={["reveal-enter max-w-4xl", className].filter(Boolean).join(" ")}>
      {eyebrow ? (
        <p
          className={[
            "text-xs font-semibold uppercase tracking-[0.3em] text-blue-600",
            eyebrowClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={[
          "mt-2 text-2xl font-semibold leading-[1.04] tracking-[-0.04em] text-slate-950 text-balance sm:text-3xl",
          titleClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={[
            "mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8",
            descriptionClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
