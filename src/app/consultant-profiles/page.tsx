import type { Metadata } from "next";
import Link from "next/link";

const consultants = [
  "Eden",
  "Terry",
  "Joshua",
  "Emily",
  "Doug",
  "John Platz",
  "Brian Marcus",
  "Jose Acuna",
];

export const metadata: Metadata = {
  title: "Meet Our Hospitality Recruiters | Global Hospitality Consultants",
  description:
    "Our executive search consultants are former hospitality professionals with deep industry experience. Meet the Global Hospitality team behind your next hire.",
  keywords:
    "hospitality executive recruiters, hotel recruiter bios, Global Hospitality consultants, recruiter team, executive search team profiles",
  openGraph: {
    title: "Meet Our Hospitality Consultants | Global Hospitality",
    description:
      "Our consultants are seasoned industry veterans with operational experience across hotels, resorts, restaurants, and clubs. Get to know the experts behind Global Hospitality.",
    url: "https://globalhospitality.com/consultants",
  },
  alternates: { canonical: "https://globalhospitality.com/consultants" },
};

export default function ConsultantProfiles() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">Our Team</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Consultant Profiles
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Our understanding of your needs comes from inside the business. Global Hospitality
            executive search consultants are seasoned professionals who began their hospitality
            careers in operational roles such as general managers, food and beverage directors, chefs,
            and other leadership positions. Many hold degrees from top hotel schools.
          </p>
        </div>
      </section>

      {/* Consultant Grid */}
      <section className="bg-white py-20 md:py-24 px-6" aria-labelledby="consultants-heading">
        <h2 id="consultants-heading" className="sr-only">Our Consultants</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {consultants.map((name) => (
            <div
              key={name}
              className="bg-neutral-100 p-6 rounded-2xl shadow-card text-center hover:shadow-card-hover transition-shadow duration-200"
            >
              <div
                className="h-20 w-20 mx-auto rounded-full bg-brand-primary text-white flex items-center justify-center text-xl font-heading font-bold"
                aria-hidden="true"
              >
                {name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")}
              </div>
              <p className="mt-4 font-heading font-semibold text-lg text-neutral-800">{name}</p>
            </div>
          ))}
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