import { type ReactNode } from "react";
import { Hero } from "@/components/layout";
import { CTA } from "@/components/layout";

type IndustryLayoutProps = {
  hero: {
    heading: string;
    body: string;
    tagline?: string;
  };
  children: ReactNode;
  cta: {
    heading: string;
    body: string;
    variant?: "light" | "primary";
    primaryAction?: { label: string; href: string };
    secondaryAction?: { label: string; href: string };
  };
};

/**
 * IndustryLayout — composed page shell for industry vertical pages.
 * Hero → RichText content → CTA.
 * The content section is left to the caller via children,
 * so pages can add Grid, Callout, or custom sections as needed.
 */
export function IndustryLayout({ hero, children, cta }: IndustryLayoutProps) {
  return (
    <main className="font-body text-neutral-800">
      <Hero
        heading={hero.heading}
        body={hero.body}
        tagline={hero.tagline}
      />
      {children}
      <CTA
        heading={cta.heading}
        body={cta.body}
        variant={cta.variant ?? "light"}
        primaryAction={cta.primaryAction}
        secondaryAction={cta.secondaryAction}
      />
    </main>
  );
}