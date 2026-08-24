import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <p className="af-eyebrow">{eyebrow}</p>
      <h2
        id={id}
        className="mt-3 text-[clamp(1.85rem,4.2vw,2.9rem)] leading-[1.1] font-semibold tracking-[-0.025em] af-text-gradient"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base text-mute md:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
