import { type ReactNode } from "react";

type HeroProps = {
  heading: string;
  subheading?: string;
  body?: string;
  tagline?: string;
  actions?: ReactNode;
  className?: string;
  bg?: "accent" | "primary" | "light" | "white";
  centered?: boolean;
};

const bgMap: Record<string, string> = {
  accent: "bg-brand-accent",
  primary: "bg-brand-primary",
  light: "bg-brand-light",
  white: "bg-white",
};

/**
 * Hero — page-level heading block.
 * Clean, authoritative typography. No animations.
 */
export function Hero({
  heading,
  subheading,
  body,
  tagline,
  actions,
  className = "",
  bg = "accent",
  centered = true,
}: HeroProps) {
  const bgClass = bgMap[bg] ?? "bg-brand-accent";
  const centerClass = centered ? "text-center" : "";

  return (
    <section className={`${bgClass} py-20 md:py-28 lg:py-32 px-6 ${centerClass} ${className}`}>
      <div className="max-w-4xl mx-auto">
        {tagline && (
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">
            {tagline}
          </p>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
          {heading}
        </h1>
        {body && (
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800 mb-6">
            {body}
          </p>
        )}
        {subheading && (
          <p className="text-sm text-brand-dark font-medium tracking-wide mb-8">{subheading}</p>
        )}
        {actions && <div className="flex justify-center gap-4 flex-wrap">{actions}</div>}
      </div>
    </section>
  );
}