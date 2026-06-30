import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Code of Ethics | Global Hospitality Executive Search",
  description:
    "Learn about the Global Hospitality Code of Ethics. We uphold confidentiality, professionalism, and fairness in every client and candidate relationship.",
  keywords:
    "Global Hospitality code of ethics, hospitality recruiter standards, executive search ethics, recruitment confidentiality, professional conduct",
  openGraph: {
    title: "Code of Ethics | Global Hospitality Executive Search",
    description:
      "Our Code of Ethics outlines our commitment to confidentiality, professionalism, and integrity throughout the hospitality recruitment process.",
    url: "https://globalhospitality.com/code-of-ethics",
  },
  alternates: { canonical: "https://globalhospitality.com/code-of-ethics" },
};

const pledges = [
  "Respect the confidentiality of information received from both clients and candidates.",
  "Maintain the anonymity and confidentiality of a client until permission for disclosure has been given.",
  "Screen, evaluate, and reference all candidates as part of the hiring process.",
  "Abide by all provisions and laws of the Employment Agencies Act, the Human Rights Code, and/or the EEOC.",
  "Stand behind our work with the most comprehensive performance pledge in the industry — the Global one-year guarantee.",
];

const neverPledges = [
  "Submit unsolicited resumes.",
  "Forward a resume without the candidate's consent.",
  "Solicit the employees of an active Global client.",
  "Recruit any employee we have previously placed.",
  "Knowingly withhold pertinent information that might influence decisions.",
];

export default function CodeOfEthics() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">Our Standards</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Code of Ethics
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Our Professional Code of Ethics is the foundation of our commitment to every firm and every person with whom we work.
          </p>
        </div>
      </section>

      {/* Pledges */}
      <section className="bg-white py-20 md:py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8 text-lg leading-relaxed text-neutral-800">
            <p>
              Global Hospitality client relationships are built on mutual respect, loyalty, and
              discretion. We honor the trust placed in us with every contract by making an absolute
              commitment: to earn that trust fully and never compromise it.
            </p>

            <h2 className="text-2xl font-heading font-semibold text-brand-dark pt-4">We pledge to always:</h2>
            <ul className="space-y-3 ml-4">
              {pledges.map((pledge, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-brand-dark mt-1 flex-shrink-0" aria-hidden="true">✓</span>
                  <span>{pledge}</span>
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-heading font-semibold text-brand-dark pt-4">We pledge never to:</h2>
            <ul className="space-y-3 ml-4">
              {neverPledges.map((pledge, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-brand-dark mt-1 flex-shrink-0" aria-hidden="true">✗</span>
                  <span>{pledge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-gray-50 py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl font-heading font-semibold text-neutral-900 leading-snug italic">
            &ldquo;Global Hospitality has been an excellent partner in building our management team.
            Working with Brian Marcus made the process smooth and efficient, and ultimately, we got
            an outstanding General Manager at a time when skilled talent was very difficult to
            find.&rdquo;
          </blockquote>
          <p className="mt-4 text-brand-dark font-medium">&mdash; Gillian</p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-accent py-16 md:py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/proposal" className="btn-primary">Request for Proposal</Link>
            <Link href="/contact" className="btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}