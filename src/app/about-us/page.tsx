import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why Global Hospitality? | Retained Executive Search Since 1992",
  description:
    "Learn why Global Hospitality is the trusted retained executive search firm for hotels, restaurants, clubs, and luxury properties worldwide. Hospitality roots, results-driven approach, and global reach.",
  keywords:
    "retained executive search, hospitality recruitment firm, global hospitality, restaurant headhunting, luxury hospitality recruiter",
  openGraph: {
    title: "Why Global Hospitality?",
    description:
      "Global Hospitality is a trusted leader in retained executive search for the hospitality industry, delivering experienced leadership for hotels, restaurants, clubs, and more.",
    url: "https://globalhospitality.com/about-us",
  },
  alternates: { canonical: "https://globalhospitality.com/about-us" },
};

export default function About() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">About Us</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Why Global Hospitality?
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Hospitality is all we do. Our team includes former general managers, chefs, and industry leaders who bring insider experience to every search.
          </p>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-white py-20 md:py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-16">
          <article>
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-dark mb-4">Hospitality is All We Do</h2>
            <p className="text-lg leading-relaxed text-neutral-800">
              At Global Hospitality, hospitality is our exclusive focus. Our team includes former
              general managers, chefs, food &amp; beverage directors, and other seasoned industry
              leaders — many of whom hold degrees from top-ranked hotel schools. This insider experience
              equips us to deliver precise, insightful recruiting solutions based on real-world
              understanding.
            </p>
          </article>

          <article>
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-dark mb-4">Real Results, Since 1992</h2>
            <p className="text-lg leading-relaxed text-neutral-800">
              With over 30 years of specialized experience, Global Hospitality has partnered with
              leading hotel groups, restaurant brands, private clubs, and resorts to recruit
              world-class talent. Our retained search model ensures undivided attention to every
              client, and our placements consistently drive long-term impact.
            </p>
          </article>

          <article>
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-dark mb-4">Global Reach, Local Insight</h2>
            <p className="text-lg leading-relaxed text-neutral-800">
              Our international footprint allows us to conduct efficient, targeted executive searches
              whether local, regional, or global. With an expansive proprietary database and trusted
              partner network, we source high-caliber professionals quickly and discreetly.
            </p>
          </article>

          <article>
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-brand-dark mb-4">Integrity That Builds Trust</h2>
            <p className="text-lg leading-relaxed text-neutral-800">
              We act as a true extension of your leadership team. Known for transparency and
              discretion, we uphold the highest ethical standards in every engagement. Clients return
              to us again and again because we never compromise on trust.
            </p>
          </article>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-gray-50 py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl font-heading font-semibold text-neutral-900 leading-snug italic">
            &ldquo;I LOVE Aimee! She and I think so much alike that I think we must be related. I dread it
            when I will probably get that envelope telling me what a great time she has had working
            for me BUT … time to move on. My first call will be to you for sure!&rdquo;
          </blockquote>
          <p className="mt-4 text-brand-dark font-medium">&mdash; Shirlee G.</p>
        </div>
      </section>

      {/* CTAs */}
      <section className="bg-brand-accent py-16 md:py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-heading font-semibold text-brand-dark mb-6">Ready to Work With Us?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/proposal" className="btn-primary">Request for Proposal</Link>
            <Link href="/contact" className="btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}