import type { Metadata } from "next";
import Link from "next/link";

const areas = [
  {
    title: "Hotels & Resorts",
    path: "/hotels-resorts",
    description:
      "A hallmark of Global Hospitality's strength is the network of relationships built with hotel operators worldwide. Our recruiters, many with experience in luxury hotel management, place leaders in roles like General Manager, Director of Sales, and Financial Controller.",
  },
  {
    title: "Restaurants",
    path: "/restaurants",
    description:
      "We work with top restaurant groups to place back-of-house and front-of-house executives. From Executive Chefs to VPs of Operations, we support fine dining, casual chains, and independent concepts.",
  },
  {
    title: "Clubs",
    path: "/clubs",
    description:
      "From private golf and country clubs to yacht and city clubs, we recruit General Managers, Executive Chefs, Membership Directors, and operations leaders who understand member-first service.",
  },
  {
    title: "Campus Dining and Campus Services",
    path: "/campus-dining-and-campus-services",
    description:
      "We support educational institutions with recruitment for Auxiliary Services, Dining Directors, Catering leadership, and Facilities Management, ensuring smooth and student-focused operations.",
  },
  {
    title: "Spas",
    path: "/spas",
    description:
      "Our spa and wellness search practice places Spa Directors, Retail Managers, and treatment experts in five-star resorts, urban retreats, and destination spas around the world.",
  },
  {
    title: "Food Services",
    path: "/food-services",
    description:
      "For high-volume catering operations and service contractors in stadiums, convention centers, and institutions, we deliver operational leaders with deep logistics and production expertise.",
  },
  {
    title: "Casinos",
    path: "/casinos",
    description:
      "Global Hospitality places executives in tribal, riverboat, and resort casinos, where hospitality, gaming, entertainment, and compliance intersect.",
  },
  {
    title: "Private Service",
    path: "/private-service",
    description:
      "We match high-net-worth households with Estate Managers, Personal Chefs, Butlers, and Housekeepers through a confidential, relationship-driven process.",
  },
  {
    title: "Senior Living",
    path: "/senior-living",
    description:
      "We help senior living providers recruit General Managers, Culinary Directors, and Wellness leaders who bring compassion and hospitality excellence to residential care.",
  },
  {
    title: "Food & Beverage Production",
    path: "/food-beverage-production-recruitment",
    description:
      "We recruit executives in food manufacturing, logistics, operations, and innovation, supporting supply chain success from production to distribution.",
  },
];

export const metadata: Metadata = {
  title: "Hospitality Executive Search by Sector | Global Hospitality",
  description:
    "Explore the hospitality sectors we serve including hotels, restaurants, senior living, spas, casinos, and more. Global Hospitality recruits experienced executives for leadership roles across hospitality.",
  keywords:
    "hospitality executive search, hotel recruitment, restaurant executive hiring, spa recruitment agency, casino staffing, campus dining recruiting, private service staffing",
  openGraph: {
    title: "Hospitality Executive Search by Sector",
    description:
      "Learn about the industries served by Global Hospitality including hotels, restaurants, senior living, spas, and private clubs.",
    url: "https://globalhospitality.com/category/area-of-expertise",
  },
  alternates: { canonical: "https://globalhospitality.com/category/area-of-expertise" },
};

export default function AreaOfExpertise() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">What We Do</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Areas of Expertise
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Deep specialization across the hospitality sectors that demand proven leadership.
          </p>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="bg-white py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {areas.map(({ title, description, path }) => (
            <article
              key={path}
              className="bg-neutral-100 p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-shadow duration-200"
            >
              <h2 className="text-xl font-heading font-semibold text-brand-dark mb-3">{title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{description}</p>
              <Link
                href={path}
                className="text-brand-dark font-medium hover:underline text-sm"
                aria-label={`Learn more about executive recruitment for ${title}`}
              >
                Learn More →
              </Link>
            </article>
          ))}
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
    </main>
  );
}