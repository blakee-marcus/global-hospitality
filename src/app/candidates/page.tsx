import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Join Our Network | Global Hospitality",
  description:
    "For senior hospitality leaders ready for what's next — confidential opportunities, strategic career moves, and long-term partnership with Global Hospitality.",
  alternates: { canonical: "https://globalhospitality.com/candidates" },
};

export default function CandidatesPage() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">For Candidates</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Join Our Network
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            For Leaders Ready for What&apos;s Next. Confidential opportunities. Strategic career moves. Long-term partnership.
          </p>
        </div>
      </section>

      {/* Roles */}
      <section className="bg-white py-20 md:py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-dark mb-8">
            Who We Work With
          </h2>
          <ul className="space-y-3 text-lg text-neutral-800">
            <li>General Managers &amp; COOs</li>
            <li>Executive Chefs &amp; Culinary Leaders</li>
            <li>Directors of Food &amp; Beverage</li>
            <li>Senior Operations Leaders</li>
            <li>Multi-unit &amp; Corporate Executives</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-accent py-16 md:py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <Link href="/contact" className="btn-primary text-lg">Submit Your Profile</Link>
        </div>
      </section>
    </main>
  );
}