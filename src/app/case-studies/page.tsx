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
    <main className="bg-white text-gray-800 px-6 py-20 max-w-5xl mx-auto font-body text-center">
      <h1 className="text-4xl font-heading font-bold text-brand-primary mb-6">
        Selected Placements
      </h1>
      <p className="text-lg leading-relaxed max-w-2xl mx-auto mb-8">
        Every placement tells a story of speed, fit, and lasting impact. Case studies coming soon.
      </p>
      <div className="flex justify-center gap-4">
        <Link
          href="/proposal"
          className="bg-brand-primary text-white px-6 py-3 rounded-full hover:bg-brand-dark transition"
        >
          Start a Confidential Search
        </Link>
        <Link
          href="/contact"
          className="border border-brand-primary text-brand-primary px-6 py-3 rounded-full hover:bg-brand-primary hover:text-white transition"
        >
          Contact Us
        </Link>
      </div>
    </main>
  );
}