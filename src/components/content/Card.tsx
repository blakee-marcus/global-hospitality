import { type ReactNode } from "react";
import Link from "next/link";

type CardProps = {
  variant?: "default" | "process" | "industry" | "feature";
  title: string;
  description?: string;
  children?: ReactNode;
  href?: string;
  stepNumber?: string;
  className?: string;
};

const variantStyles: Record<string, string> = {
  default: "bg-white p-8 rounded-2xl shadow-card",
  process: "text-center p-6",
  industry:
    "bg-neutral-100 p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-shadow duration-200",
  feature: "bg-white p-8 rounded-2xl shadow-card",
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
          <div className="w-14 h-14 rounded-full bg-brand-primary text-white flex items-center justify-center text-xl font-bold font-heading mx-auto mb-4">
            {stepNumber}
          </div>
        )}
        <h3 className="text-lg font-heading font-semibold text-brand-dark mb-2">{title}</h3>
        {description && (
          <p className="text-sm text-neutral-800 leading-relaxed">{description}</p>
        )}
      </div>
    );
  }

  // Industry variant: card with link and hover
  if (variant === "industry") {
    return (
      <article className={`${style} ${className}`}>
        <h3 className="text-lg font-heading font-semibold text-brand-dark mb-2">{title}</h3>
        {description && (
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">{description}</p>
        )}
        {children}
        {href && (
          <Link
            href={href}
            className="text-brand-dark font-medium hover:underline text-sm mt-auto inline-block"
          >
            Learn More →
          </Link>
        )}
      </article>
    );
  }

  // Default / feature variant
  return (
    <div className={`${style} ${className}`}>
      <h3 className="text-lg font-heading font-semibold text-brand-dark mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      )}
      {children}
    </div>
  );
}