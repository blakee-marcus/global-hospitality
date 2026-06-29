import Link from "next/link";

type CalloutProps = {
  variant?: "quote" | "testimonial" | "statistic" | "highlight";
  quote?: string;
  author?: string;
  value?: string; // for statistic variant
  label?: string; // for statistic/highlight
  description?: string; // for highlight
  href?: string; // for highlight CTA
  linkText?: string;
  className?: string;
};

/**
 * Callout — attention-grabbing content block with variants.
 * - quote: italic pull-quote with attribution
 * - testimonial: styled quote in a card (used in grids)
 * - statistic: big number with label
 * - highlight: bold statement with optional link
 */
export function Callout({
  variant = "quote",
  quote,
  author,
  value,
  label,
  description,
  href,
  linkText,
  className = "",
}: CalloutProps) {
  if (variant === "testimonial") {
    return (
      <div className={`bg-gray-50 p-6 rounded-xl shadow-card ${className}`}>
        <blockquote className="italic text-gray-700 text-sm leading-relaxed mb-4">
          &ldquo;{quote}&rdquo;
        </blockquote>
        {author && (
          <p className="text-brand-primary font-medium text-sm">&ndash; {author}</p>
        )}
      </div>
    );
  }

  if (variant === "statistic") {
    return (
      <div className={`text-center ${className}`}>
        <div className="text-4xl md:text-5xl font-heading font-bold text-brand-primary mb-2">
          {value}
        </div>
        {label && (
          <p className="text-sm text-gray-600 font-medium">{label}</p>
        )}
      </div>
    );
  }

  if (variant === "highlight") {
    return (
      <div className={`text-center ${className}`}>
        <p className="text-2xl md:text-3xl font-heading font-semibold text-neutral-900 italic">
          {quote}
        </p>
        {description && (
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">{description}</p>
        )}
        {href && (
          <Link
            href={href}
            className="text-brand-primary font-medium hover:underline mt-4 inline-block"
          >
            {linkText ?? "Learn more"} →
          </Link>
        )}
      </div>
    );
  }

  // Default: quote variant
  return (
    <div className={`text-center ${className}`}>
      <blockquote className="text-2xl md:text-3xl font-heading font-semibold text-neutral-900 italic">
        &ldquo;{quote}&rdquo;
      </blockquote>
      {author && (
        <p className="mt-4 text-sm text-brand-dark font-medium">{author}</p>
      )}
    </div>
  );
}