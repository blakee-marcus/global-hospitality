import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How We Work | Global Hospitality Executive Search",
  description:
    "Discover how Global Hospitality conducts retained executive search and recruitment for hotels, resorts, restaurants, clubs, casinos, and more. Learn about our process and view open roles.",
  keywords:
    "retained executive search, hospitality search process, hotel recruiter process, restaurant recruitment agency, casino talent placement, no candidate fees",
  openGraph: {
    title: "How We Work | Global Hospitality",
    description:
      "We recruit top hospitality talent globally — placing leaders in hotels, restaurants, and resorts. Learn how we work and view our featured roles.",
    url: "https://globalhospitality.com/how-we-work",
  },
  alternates: { canonical: "https://globalhospitality.com/how-we-work" },
};

export default function HowWeWork() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">Our Process</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            What We Do
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Global Hospitality partners with hospitality organizations worldwide — conducting retained executive searches with precision, discretion, and a 1-year guarantee.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="bg-white py-20 md:py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-8 text-lg leading-relaxed text-neutral-800">
          <p>
            Global Hospitality partners with hospitality organizations worldwide — including hotels,
            resorts, spas, restaurants, private clubs, and casinos. Our experienced recruiters have
            built a proprietary database of thousands of candidates and maintain strong
            relationships within the global hospitality community.
          </p>
          <p>
            Our mission is clear: to place the best executive and leadership talent where they can
            make a measurable, lasting impact. We uphold the highest ethical standards and aim to
            build long-term partnerships between professionals and world-class employers.
          </p>
          <p>
            Our services are always retained by the client. As a candidate, you will never be asked
            to pay a fee. Instead, you gain access to exclusive opportunities and expert guidance
            from a global hospitality search partner.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="bg-gray-50 py-16 md:py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-dark text-center mb-12">Our Search Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { step: "1", title: "Define", desc: "Align on leadership profile, objectives, and organizational culture" },
              { step: "2", title: "Target", desc: "Engage top-performing candidates through our proprietary network" },
              { step: "3", title: "Present", desc: "Qualified candidates presented immediately — no shortlist delays" },
              { step: "4", title: "Support", desc: "Through hiring, onboarding, and a 1-year replacement guarantee" },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-full bg-brand-primary text-white flex items-center justify-center font-heading font-bold">
                  {step}
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-brand-dark text-lg mb-1">{title}</h3>
                  <p className="text-neutral-800 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-brand-accent py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl font-heading font-semibold text-neutral-900 leading-snug italic">
            &ldquo;I really appreciated working with Global Hospitality. The professionalism and
            dedication to filling our vacant Executive Chef position by Brian was exceptional. He
            worked very hard to find the right fit for our hotel and did an outstanding job. Our new
            Executive Chef is exceeding all expectations.&rdquo;
          </blockquote>
          <p className="mt-4 text-brand-dark font-medium">&mdash; Tony M.</p>
        </div>
      </section>

      {/* CTAs */}
      <section className="bg-white py-16 md:py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/proposal" className="btn-primary">Learn About Our Search Process</Link>
            <Link href="/positions-we-recruit" className="btn-secondary">View Featured Opportunities</Link>
          </div>
        </div>
      </section>
    </main>
  );
}