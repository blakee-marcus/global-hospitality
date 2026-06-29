import { type ReactNode } from "react";

type RichTextProps = {
  children: ReactNode;
  className?: string;
  prose?: boolean; // apply prose-like max-width
  size?: "sm" | "base" | "lg";
};

const sizeMap: Record<string, string> = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
};

/**
 * RichText — structured body content with comfortable reading width.
 * Wraps paragraphs, lists, headings — anything that's long-form text.
 */
export function RichText({
  children,
  className = "",
  prose = true,
  size = "base",
}: RichTextProps) {
  const proseClass = prose ? "max-w-4xl mx-auto" : "";
  const sizeClass = sizeMap[size] ?? "text-base";

  return (
    <div className={`space-y-6 leading-relaxed text-neutral-800 ${sizeClass} ${proseClass} ${className}`}>
      {children}
    </div>
  );
}