import { type ReactNode } from "react";
import { motion } from "framer-motion";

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
 * Used for homepage hero, industry page heroes, and any section that
 * introduces a page or major content area with a prominent heading.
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
    <section className={`${bgClass} py-20 md:py-28 px-6 ${centerClass} ${className}`}>
      <div className="max-w-4xl mx-auto">
        {tagline && (
          <motion.p
            className="uppercase tracking-widest text-sm text-brand-dark mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {tagline}
          </motion.p>
        )}
        <motion.h1
          className="text-4xl md:text-6xl font-heading font-bold text-brand-primary mb-6 leading-tight"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {heading}
        </motion.h1>
        {body && (
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800 mb-4">
            {body}
          </p>
        )}
        {subheading && (
          <p className="text-sm text-brand-dark font-medium mb-8">{subheading}</p>
        )}
        {actions && <div className="flex justify-center gap-4 flex-wrap">{actions}</div>}
      </div>
    </section>
  );
}