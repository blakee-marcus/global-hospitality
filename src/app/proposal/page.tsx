import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Request a Proposal | Global Hospitality Executive Search",
  description:
    "Submit a proposal request to Global Hospitality. Let our expert hospitality recruiters help you find top-tier talent in the U.S., Canada, and internationally.",
  keywords:
    "hospitality executive search proposal, recruit hospitality leaders, hospitality recruiters Los Angeles Toronto, request recruiter services",
  openGraph: {
    title: "Request a Proposal | Global Hospitality",
    description:
      "Looking for expert hospitality recruiters? Request a proposal from Global Hospitality's offices in Los Angeles or Toronto to start your executive search.",
    url: "https://globalhospitality.com/proposal",
  },
  alternates: { canonical: "https://globalhospitality.com/proposal" },
};

export default function Proposal() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">Start Your Search</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Request a Proposal
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Global Hospitality will skillfully help you find the talent that will make customers sing
            your praises. We&apos;re happy to discuss how we can assist you — promptly and professionally.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="bg-white py-20 md:py-24 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6 text-lg leading-relaxed text-neutral-800">
          <p>
            If you&apos;re seeking the perfect fit for your organization, want to explore your staffing
            needs, or have questions about our executive search services, please use the appropriate
            request link below. A knowledgeable member of our team will reach out at your convenience.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12 max-w-3xl mx-auto">
          <Link
            href="/proposal-request-los-angeles"
            className="btn-primary"
          >
            Los Angeles Office: Request Proposal
          </Link>
          <Link
            href="/proposal-request-toronto"
            className="btn-secondary"
          >
            Toronto Office: Request Proposal
          </Link>
        </div>

        <p className="mt-12 text-center text-sm text-gray-600 max-w-2xl mx-auto">
          Prefer to connect another way? Contact us directly by phone or email — we&apos;d be happy to
          answer your questions and discuss how Global can best assist you.
        </p>
      </section>
    </main>
  );
}