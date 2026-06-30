import { type ReactNode } from "react";

type RichTextProps = {
  children: ReactNode;
  className?: string;
  prose?: boolean;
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
  size = "lg",
}: RichTextProps) {
  const proseClass = prose ? "max-w-4xl mx-auto" : "";
  const sizeClass = sizeMap[size] ?? "text-lg";

  return (
    <div className={`space-y-6 leading-relaxed text-neutral-800 ${sizeClass} ${proseClass} ${className}`}>
      {children}
    </div>
  );
}