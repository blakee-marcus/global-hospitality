import { type ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  bg?: "white" | "accent" | "light" | "primary" | "gray-50";
  py?: string; // e.g. "16", "20" — maps to py-16, py-20
  id?: string;
};

const bgMap: Record<string, string> = {
  white: "bg-white",
  accent: "bg-brand-accent",
  light: "bg-brand-light",
  primary: "bg-brand-primary",
  "gray-50": "bg-gray-50",
};

/**
 * Section — the fundamental page building block.
 * Provides consistent vertical padding, background, and max-width centering.
 * Wrap any content in a Section to get the standard vertical rhythm.
 */
export function Section({
  children,
  className = "",
  bg = "white",
  py = "20",
  id,
}: SectionProps) {
  const bgClass = bgMap[bg] ?? "bg-white";
  const pyClass = `py-${py}`;

  return (
    <section
      id={id}
      className={`${bgClass} ${pyClass} px-6 ${className}`}
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}