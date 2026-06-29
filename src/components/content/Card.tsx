import { type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

type CardProps = {
  variant?: "default" | "process" | "industry" | "feature";
  title: string;
  description?: string;
  children?: ReactNode;
  href?: string;
  stepNumber?: string; // for process variant
  className?: string;
};

const variantStyles: Record<string, string> = {
  default: "bg-white p-6 rounded-2xl shadow-card",
  process: "text-center",
  industry:
    "bg-neutral-100 p-6 rounded-2xl shadow-card hover:shadow-md transition",
  feature: "bg-white p-6 rounded-2xl shadow-card",
};

/**
 * Card — versatile content card with variants.
 * - default: basic white card with shadow
 * - process: numbered step with circle indicator
 * - industry: interactive card with hover state and link
 * - feature: white card for differentiators/features
 */
export function Card({
  variant = "default",
  title,
  description,
  children,
  href,
  stepNumber,
  className = "",
}: CardProps) {
  const style = variantStyles[variant] ?? variantStyles.default;

  // Process variant: numbered step with circle
  if (variant === "process") {
    return (
      <div className={`${style} ${className}`}>
        {stepNumber && (
          <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">
            {stepNumber}
          </div>
        )}
        <h3 className="font-bold text-brand-dark mb-1">{title}</h3>
        {description && (
          <p className="text-sm text-neutral-800">{description}</p>
        )}
      </div>
    );
  }

  // Industry variant: interactive card with link and hover
  if (variant === "industry") {
    return (
      <motion.article
        className={`${style} ${className}`}
        whileHover={{ scale: 1.02 }}
      >
        <h3 className="text-lg font-bold text-brand-primary mb-2">{title}</h3>
        {description && (
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">{description}</p>
        )}
        {children}
        {href && (
          <Link
            href={href}
            className="text-brand-dark font-medium hover:underline text-sm"
          >
            Learn More →
          </Link>
        )}
      </motion.article>
    );
  }

  // Default / feature variant
  return (
    <div className={`${style} ${className}`}>
      <h3 className="text-lg font-bold text-brand-primary mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      )}
      {children}
    </div>
  );
}