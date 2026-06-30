import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Guarantee | 1-Year Placement Guarantee",
  description:
    "Global Hospitality offers an industry-leading one-year guarantee on all hospitality executive placements. Learn how we ensure long-term success with every hire.",
  keywords:
    "hospitality executive search guarantee, one-year placement assurance, Global Hospitality promise, recruitment satisfaction guarantee, hospitality talent retention",
  openGraph: {
    title: "Our Guarantee | Global Hospitality Executive Search",
    description:
      "We back every hospitality executive placement with a one-year guarantee. Discover our commitment to candidate fit, retention, and long-term client success.",
    url: "https://globalhospitality.com/guarantee",
  },
  alternates: { canonical: "https://globalhospitality.com/guarantee" },
};

export default function Guarantee() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-primary py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-white/80 mb-4">Our Commitment</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-[1.1]">
            The Global Guarantee
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-white/90">
            We stand behind every placement. If it doesn&apos;t work out within the first year, we conduct a replacement search at no additional cost.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="bg-white py-20 md:py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-8 text-lg leading-relaxed text-neutral-800">
          <p>
            Global Hospitality takes great care to ensure our clients receive not only qualified
            candidates but the right candidates. From initial contact through final placement, we
            focus on building long-term value through the right cultural and professional fit.
          </p>
          <p>
            As part of our commitment to excellence, we conduct extensive due diligence in
            collaboration with our clients. This includes structured interviews, background checks,
            and detailed reference reviews — ensuring confidence in every hire.
          </p>
          <p>
            We proudly offer an industry-leading <strong>one-year guarantee</strong> on every executive placement.
            Should a placement not meet expectations within the first year, we will conduct a
            replacement search at no additional cost.
          </p>
          <p>
            If you&apos;d like to learn more about our placement guarantee and process, please{" "}
            <Link href="/contact" className="text-brand-dark font-medium hover:underline">
              contact one of our consultants
            </Link>{" "}
            today.
          </p>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-gray-50 py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl font-heading font-semibold text-neutral-900 leading-snug italic">
            &ldquo;Thank you so much Terry – it was a pleasure to work with you again. I have always
            appreciated and admired the quality you bring in presenting candidates to us. With our
            growth, don&apos;t be surprised if I reach out to you for assistance again in the near
            future!&rdquo;
          </blockquote>
          <p className="mt-4 text-brand-dark font-medium">&mdash; Tracy W.</p>
        </div>
      </section>

      {/* CTAs */}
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