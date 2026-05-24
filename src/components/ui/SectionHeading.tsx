import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  descriptionClassName?: string;
  titleClassName?: string;
  eyebrowClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  descriptionClassName,
  titleClassName,
  eyebrowClassName,
}: SectionHeadingProps) {
  return (
    <div className="reveal-enter max-w-4xl">
      {eyebrow ? (
        <p
          className={[
            "tv-eyebrow",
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
          "tv-hero-title mt-2",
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
            "tv-hero-body mt-4 max-w-3xl",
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
