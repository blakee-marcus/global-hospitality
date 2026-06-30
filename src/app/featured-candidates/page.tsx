import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Featured Candidates | Global Hospitality",
  description:
    "Explore featured senior hospitality executives available through Global Hospitality's retained executive search practice.",
  alternates: { canonical: "https://globalhospitality.com/featured-candidates" },
};

export default function FeaturedCandidatesPage() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">For Candidates</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Featured Candidates
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Our network includes senior hospitality leaders across private clubs, hotels, resorts, and restaurants. Contact us to discuss your leadership needs.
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