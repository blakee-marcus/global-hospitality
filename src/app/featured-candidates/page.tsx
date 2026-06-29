import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Featured Candidates | Global Hospitality",
  description:
    "Explore featured senior hospitality executives available through Global Hospitality's executive search practice.",
  alternates: { canonical: "https://globalhospitality.com/featured-candidates" },
};

export default function FeaturedCandidatesPage() {
  return (
    <main className="bg-white text-gray-800 px-6 py-20 max-w-5xl mx-auto font-body text-center">
      <h1 className="text-4xl font-heading font-bold text-brand-primary mb-6">
        Featured Candidates
      </h1>
      <p className="text-lg leading-relaxed max-w-2xl mx-auto mb-8">
        Our network includes senior hospitality leaders across private clubs, hotels, resorts, and
        restaurants. Contact us to discuss your leadership needs.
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