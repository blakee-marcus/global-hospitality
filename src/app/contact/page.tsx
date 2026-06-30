import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Global Hospitality | Executive Hospitality Recruiters",
  description:
    "Connect with Global Hospitality consultants in Los Angeles and Toronto for expert retained executive search services in the hospitality industry.",
  keywords:
    "hospitality recruiters contact, executive search firm hospitality, Global Hospitality email, Global Hospitality phone, recruiter offices",
  openGraph: {
    title: "Contact Global Hospitality Recruiters",
    description:
      "Get in touch with Global Hospitality's executive search teams in Los Angeles and Toronto. We specialize in global hospitality recruitment and consulting.",
    url: "https://globalhospitality.com/contact",
  },
  alternates: { canonical: "https://globalhospitality.com/contact" },
};

export default function Contact() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">Get In Touch</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Contact Us
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Global Hospitality consultants are ready to help you find the perfect match. Contact one of our offices and a consultant will be happy to assist you.
          </p>
        </div>
      </section>

      {/* Offices */}
      <section className="bg-white py-20 md:py-24 px-6" aria-labelledby="contact-heading">
        <h1 id="contact-heading" className="sr-only">Contact Us</h1>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          {/* Los Angeles Office */}
          <div className="bg-neutral-100 p-8 rounded-2xl shadow-card">
            <h2 className="text-2xl font-heading font-semibold text-brand-dark mb-6">Los Angeles Office</h2>
            <div className="space-y-3 text-neutral-800">
              <p className="font-medium">Global Hospitality, Inc.</p>
              <p>Pasadena, CA 91107, USA</p>
              <p>
                <span className="font-medium">Tel: </span>
                <a href="tel:16268361222" className="text-brand-dark hover:underline">
                  626.836.1222
                </a>
              </p>
              <p>
                <span className="font-medium">Email: </span>
                <a href="mailto:mail@globalhospitality.com" className="text-brand-dark hover:underline">
                  mail@globalhospitality.com
                </a>
              </p>
            </div>
            <Link
              href="/proposal-request-los-angeles"
              className="btn-primary mt-6"
            >
              Request Proposal
            </Link>
          </div>

          {/* Toronto Office */}
          <div className="bg-neutral-100 p-8 rounded-2xl shadow-card">
            <h2 className="text-2xl font-heading font-semibold text-brand-dark mb-6">Toronto Office</h2>
            <div className="space-y-3 text-neutral-800">
              <p className="font-medium">Global Hospitality Search Consultants, Ltd.</p>
              <p>Toronto, Ontario, Canada</p>
              <p>
                Licensed to operate as a Recruiter in Ontario
                <br />
                License # REC-0000003525
              </p>
              <p>
                <span className="font-medium">Tel: </span>
                <a href="tel:14165383636" className="text-brand-dark hover:underline">
                  416.538.3636
                </a>
              </p>
              <p>
                <span className="font-medium">Email: </span>
                <a href="mailto:toronto@globalhospitality.com" className="text-brand-dark hover:underline">
                  toronto@globalhospitality.com
                </a>
              </p>
            </div>
            <Link
              href="/proposal-request-toronto"
              className="btn-secondary mt-6"
            >
              Request Proposal
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}