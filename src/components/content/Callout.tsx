import Link from "next/link";

type CalloutProps = {
  variant?: "quote" | "testimonial" | "statistic" | "highlight";
  quote?: string;
  author?: string;
  value?: string;
  label?: string;
  description?: string;
  href?: string;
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
      <div className={`bg-white p-8 rounded-2xl shadow-card ${className}`}>
        <blockquote className="text-gray-700 text-base leading-relaxed mb-6">
          &ldquo;{quote}&rdquo;
        </blockquote>
        {author && (
          <p className="text-brand-dark font-semibold text-sm">&mdash; {author}</p>
        )}
      </div>
    );
  }

  if (variant === "statistic") {
    return (
      <div className={`text-center ${className}`}>
        <div className="text-5xl md:text-6xl font-heading font-bold text-brand-dark mb-2">
          {value}
        </div>
        {label && (
          <p className="text-sm text-gray-600 font-medium tracking-wide uppercase">{label}</p>
        )}
      </div>
    );
  }

  if (variant === "highlight") {
    return (
      <div className={`text-center ${className}`}>
        <p className="text-2xl md:text-3xl font-heading font-semibold text-neutral-900 leading-snug">
          {quote}
        </p>
        {description && (
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">{description}</p>
        )}
        {href && (
          <Link
            href={href}
            className="btn-ghost mt-4 inline-block"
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
      <blockquote className="text-2xl md:text-3xl font-heading font-semibold text-neutral-900 leading-snug">
        &ldquo;{quote}&rdquo;
      </blockquote>
      {author && (
        <p className="mt-4 text-sm text-brand-dark font-medium">&mdash; {author}</p>
      )}
    </div>
  );
}