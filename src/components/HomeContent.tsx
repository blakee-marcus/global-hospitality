"use client";

import Link from "next/link";
import { Hero, Section, CTA } from "@/components/layout";
import { RichText, Card, Grid, Callout } from "@/components/content";

const industries = [
  {
    title: "Private Clubs",
    description:
      "Leadership for governance-driven environments. Board experience, member focus, operational expertise.",
    path: "/clubs",
  },
  {
    title: "Hotels & Resorts",
    description:
      "Executive search for luxury and boutique properties worldwide — from GMs to department heads.",
    path: "/hotels-resorts",
  },
  {
    title: "Restaurants & Culinary",
    description:
      "Executive Chefs, Restaurant GMs, multi-unit leaders. Michelin, Forbes, and high-end dining focus.",
    path: "/restaurants",
  },
  {
    title: "Specialized Sectors",
    description:
      "Higher Education, Senior Living, Wellness & Spa, Contract Food Service — hospitality-driven environments.",
    path: "/category/area-of-expertise",
  },
];

const testimonials = [
  {
    quote:
      "Brian truly understands our industry's needs with his decades of experience in high-end hospitality; he has an enormous network and 'knocks on doors'! We filled 5 key leadership positions with highly qualified candidates which saved our opening right before the season began.",
    author: "Patrick D.",
  },
  {
    quote:
      "Global Hospitality has been an excellent partner in building our management team. Working with Brian Marcus made the process smooth and efficient, and ultimately, we got an outstanding General Manager at a time when skilled talent was very difficult to find.",
    author: "Gillian",
  },
  {
    quote:
      "I really appreciated working with Global Hospitality. The professionalism and dedication to filling our vacant Executive Chef position by Brian was exceptional. Our new Executive Chef is exceeding all expectations.",
    author: "Tony M.",
  },
];

const differentiators = [
  {
    title: "No Shortlists",
    description: "Candidates presented as soon as they are ready — not after a lengthy shortlist process.",
  },
  {
    title: "Operator-Level Experience",
    description: "Our consultants are former GMs, chefs, and F&B directors — not career recruiters.",
  },
  {
    title: "Global Reach",
    description: "Access to top-tier talent worldwide, with deep networks across key hospitality markets.",
  },
  {
    title: "1-Year Replacement Guarantee",
    description: "We stand behind every placement. If it doesn't work out within the first year, we conduct a replacement search at no additional cost.",
  },
];

const processSteps = [
  { step: "1", title: "Define", desc: "Align on leadership profile and objectives" },
  { step: "2", title: "Target", desc: "Engage top-performing candidates" },
  { step: "3", title: "Present", desc: "Qualified candidates immediately" },
  { step: "4", title: "Support", desc: "Through hiring, onboarding, and beyond" },
];

export default function HomeContent() {
  return (
    <main className="font-body text-neutral-800">
      {/* ===== HERO ===== */}
      <Hero
        heading="No Shortlists. Only Proven Leaders."
        tagline="Executive Search for Luxury Hospitality"
        body="We place senior executives across private clubs, hotels, resorts, and restaurants — with the speed and precision that only comes from 30+ years of hospitality-specific expertise."
        subheading="30+ Years Experience · Global Network · 1-Year Replacement Guarantee"
        actions={
          <>
            <Link
              href="/proposal"
              className="bg-brand-primary text-white px-8 py-3 rounded-full hover:bg-brand-dark transition text-lg font-medium"
            >
              Start a Confidential Search
            </Link>
            <Link
              href="/about-us"
              className="border border-brand-primary text-brand-primary px-6 py-3 rounded-full hover:bg-brand-primary hover:text-white transition"
            >
              Why Global Hospitality?
            </Link>
          </>
        }
      />

      {/* ===== PAIN POINT ===== */}
      <Section bg="white" py="16">
        <div className="max-w-3xl mx-auto text-center">
          <Callout
            variant="highlight"
            quote="If you wait for a shortlist, you've already lost them."
            description="In hospitality, the best leaders aren't waiting around. They're running properties, leading teams, and driving results. We find them before they're looking — and present them ready to hire."
          />
        </div>
      </Section>

      {/* ===== WHY US / DIFFERENTIATORS ===== */}
      <Section bg="gray-50">
        <h2 className="text-3xl font-heading font-semibold text-center mb-12 text-brand-primary">
          Why Global Hospitality?
        </h2>
        <Grid cols={4}>
          {differentiators.map(({ title, description }) => (
            <Card key={title} variant="feature" title={title} description={description} />
          ))}
        </Grid>
        <div className="text-center mt-10">
          <Link href="/about-us" className="text-brand-primary font-medium hover:underline">
            Learn more about our team →
          </Link>
        </div>
      </Section>

      {/* ===== INDUSTRIES ===== */}
      <Section bg="white">
        <h2 className="text-3xl font-heading font-semibold text-center mb-4 text-brand-primary">
          Industries We Serve
        </h2>
        <p className="max-w-2xl mx-auto text-center text-gray-600 mb-12">
          Deep specialization across the hospitality sectors that demand proven leadership.
        </p>
        <Grid cols={4}>
          {industries.map(({ title, description, path }) => (
            <Card key={title} variant="industry" title={title} description={description} href={path} />
          ))}
        </Grid>
      </Section>

      {/* ===== PROCESS ===== */}
      <Section bg="accent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-heading font-semibold text-brand-primary mb-12">
            Our Process
          </h2>
          <Grid cols={4}>
            {processSteps.map(({ step, title, desc }) => (
              <Card key={step} variant="process" title={title} description={desc} stepNumber={step} />
            ))}
          </Grid>
          <p className="mt-8 text-sm text-brand-dark font-medium">
            Backed by a 1-Year Replacement Guarantee
          </p>
          <div className="mt-6">
            <Link href="/how-we-work" className="text-brand-primary font-medium hover:underline">
              See how we work →
            </Link>
          </div>
        </div>
      </Section>

      {/* ===== TESTIMONIALS ===== */}
      <Section bg="white">
        <h2 className="text-3xl font-heading font-semibold text-center mb-12 text-brand-primary">
          What Our Clients Say
        </h2>
        <Grid cols={3}>
          {testimonials.map(({ quote, author }, index) => (
            <Callout key={index} variant="testimonial" quote={quote} author={author} />
          ))}
        </Grid>
        <div className="text-center mt-8">
          <Link href="/gh-testimonials" className="text-brand-primary font-medium hover:underline">
            Read more testimonials →
          </Link>
        </div>
      </Section>

      {/* ===== GUARANTEE ===== */}
      <CTA
        variant="primary"
        heading="A Higher Standard of Accountability"
        body="Every search we conduct is backed by a 1-Year Replacement Guarantee."
      >
        <p className="text-sm opacity-90 mb-8 text-white">
          Demonstrates confidence in our process · Focused on long-term success, not just placement · Reduces client risk · Ensures alignment beyond the hire
        </p>
        <Link
          href="/guarantee"
          className="border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-brand-primary transition text-lg font-medium inline-block"
        >
          Learn About Our Guarantee
        </Link>
      </CTA>

      {/* ===== BOTTOM CTA ===== */}
      <CTA
        heading="Ready to Find Your Next Leader?"
        body="Start a confidential search with a team that understands hospitality from the inside. No shortlists. Proven leaders. Guaranteed results."
        primaryAction={{ label: "Start a Confidential Search", href: "/proposal" }}
        secondaryAction={{ label: "Contact Us", href: "/contact" }}
      />
    </main>
  );
}