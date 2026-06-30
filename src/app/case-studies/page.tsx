import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies | Global Hospitality",
  description:
    "Selected placements by Global Hospitality — proven results in private clubs, hotels, resorts, and restaurants.",
  alternates: { canonical: "https://globalhospitality.com/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Selected Placements
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Every placement tells a story of speed, fit, and lasting impact. Case studies coming soon.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 md:py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/proposal" className="btn-primary">Start a Confidential Search</Link>
            <Link href="/contact" className="btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}