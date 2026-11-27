import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export type Tone = "deep" | "dark" | "forest" | "mint";

const toneClasses: Record<Tone, string> = {
  deep: "bg-deep text-mint",
  dark: "bg-gradient-to-b from-dark to-deep text-mint",
  forest: "bg-gradient-to-br from-forest via-dark to-deep text-mint",
  mint: "bg-mint text-deep on-mint",
};

type SectionProps = {
  id: string;
  /** Which nav item should be highlighted while this section is in view. */
  nav?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
};

export function Section({ id, nav, tone = "deep", className = "", children, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      data-nav={nav ?? id}
      aria-labelledby={labelledBy}
      className={`relative isolate overflow-hidden py-24 sm:py-32 ${toneClasses[tone]} ${className}`}
    >
      {children}
    </section>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

type HeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  className = "",
}: HeadingProps) {
  const onLight = tone === "light";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Reveal>
        <p
          className={`eyebrow mb-5 flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${
            onLight ? "text-emerald" : "text-sage"
          }`}
        >
          <span aria-hidden="true" className={`font-semibold ${onLight ? "text-deep" : "text-mint"}`}>
            {index}
          </span>
          <span aria-hidden="true" className={`h-px w-10 ${onLight ? "bg-emerald/50" : "bg-sage/50"}`} />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className={`text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem] ${
            onLight ? "text-deep" : "text-mint"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-6 max-w-2xl text-pretty text-lg leading-relaxed ${
              onLight ? "text-forest/80" : "text-mint/70"
            } ${align === "center" ? "mx-auto" : ""}`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
