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
    <main className="bg-white text-gray-800 px-6 py-20 max-w-5xl mx-auto font-body">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-heading font-bold text-brand-primary mb-4">
          Join Our Network
        </h1>
        <p className="text-xl text-neutral-800 max-w-2xl mx-auto">
          For Leaders Ready for What&apos;s Next
        </p>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Confidential opportunities. Strategic career moves. Long-term partnership.
        </p>
      </section>

      <section className="max-w-3xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold text-brand-primary mb-6">
          Who We Work With
        </h2>
        <ul className="space-y-3 text-gray-700">
          <li>General Managers &amp; COOs</li>
          <li>Executive Chefs &amp; Culinary Leaders</li>
          <li>Directors of Food &amp; Beverage</li>
          <li>Senior Operations Leaders</li>
          <li>Multi-unit &amp; Corporate Executives</li>
        </ul>
      </section>

      <div className="text-center">
        <Link
          href="/contact"
          className="bg-brand-primary text-white px-8 py-3 rounded-full hover:bg-brand-dark transition text-lg font-medium"
        >
          Submit Your Profile
        </Link>
      </div>
    </main>
  );
}