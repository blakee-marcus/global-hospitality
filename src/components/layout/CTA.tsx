import { type ReactNode } from "react";
import Link from "next/link";

type CTAProps = {
  heading: string;
  body?: string;
  variant?: "light" | "primary";
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  children?: ReactNode;
  className?: string;
};

const variantStyles: Record<string, { bg: string; text: string; border: string }> = {
  light: {
    bg: "bg-brand-light",
    text: "text-neutral-800",
    border: "text-brand-primary",
  },
  primary: {
    bg: "bg-brand-primary",
    text: "text-white",
    border: "border-white text-white hover:bg-white hover:text-brand-primary",
  },
};

/**
 * CTA — call-to-action section, typically the last section on a page.
 * Supports light (brand-light bg) and primary (brand-primary bg) variants.
 */
export function CTA({
  heading,
  body,
  variant = "light",
  primaryAction,
  secondaryAction,
  children,
  className = "",
}: CTAProps) {
  const style = variantStyles[variant] ?? variantStyles.light;
  const isPrimary = variant === "primary";

  return (
    <section className={`${style.bg} py-16 px-6 text-center ${className}`}>
      <div className="max-w-3xl mx-auto">
        <h2
          className={`text-3xl font-heading font-semibold mb-4 ${
            isPrimary ? "text-white" : "text-brand-primary"
          }`}
        >
          {heading}
        </h2>
        {body && (
          <p className={`max-w-xl mx-auto mb-8 ${style.text}`}>{body}</p>
        )}
        {children}
        {(primaryAction || secondaryAction) && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            {primaryAction && (
              <Link
                href={primaryAction.href}
                className={`px-8 py-3 rounded-full text-lg font-medium transition ${
                  isPrimary
                    ? "border-2 border-white text-white hover:bg-white hover:text-brand-primary"
                    : "bg-brand-primary text-white hover:bg-brand-dark"
                }`}
              >
                {primaryAction.label}
              </Link>
            )}
            {secondaryAction && (
              <Link
                href={secondaryAction.href}
                className={`px-6 py-3 rounded-full transition ${
                  isPrimary
                    ? "border border-white text-white hover:bg-white hover:text-brand-primary"
                    : "border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                }`}
              >
                {secondaryAction.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}