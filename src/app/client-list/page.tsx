import Link from "next/link";
import type { Metadata } from "next";

const clients = [
  { name: "Four Seasons" },
  { name: "Hilton" },
  { name: "Marriott" },
  { name: "Hyatt" },
  { name: "Harvard University" },
  { name: "Stanford University" },
  { name: "Mandarin Oriental" },
  { name: "Fairmont Hotels" },
  { name: "Dorchester Collection" },
  { name: "Langham Hotels" },
  { name: "Club Med" },
  { name: "Aman Resorts" },
  { name: "Alaskan Dream Cruises" },
  { name: "Andina Restaurant" },
  { name: "Annandale Golf Club" },
  { name: "Arizona Biltmore" },
  { name: "Atlantific Hotels" },
  { name: "Atlantis Bahamas" },
  { name: "Bahia Principe" },
  { name: "Bel-Air Bay Club" },
  { name: "Belcampo Belize" },
  { name: "Bice San Diego" },
  { name: "Big Canyon Country Club" },
  { name: "CBS Corporation" },
  { name: "Calistoga Ranch" },
  { name: "Commerce Casino" },
  { name: "Del Paso Country Club" },
  { name: "Duke University" },
  { name: "El Monte Sagrado" },
  { name: "Emeril's Restaurants" },
  { name: "Enchantment Resort" },
  { name: "Etihad Airways" },
  { name: "Glen Ivy Hot Springs" },
  { name: "Great Wolf Lodge" },
  { name: "HCC Los Angeles" },
  { name: "Half Moon" },
  { name: "Hard Rock Hotel San Diego" },
  { name: "Iowa State University" },
  { name: "La Quinta Resort" },
  { name: "La Tennis Club" },
  { name: "Lawry's" },
  { name: "Los Poblanos" },
  { name: "Madison Club" },
  { name: "Maple Leafs" },
  { name: "Meadowood Napa Valley" },
  { name: "Millennium Hotels" },
  { name: "Multnomah Athletic Club" },
  { name: "Ojai Valley Inn" },
  { name: "Omni Hotels" },
  { name: "Paradise Point Resort" },
  { name: "RIU Hotels" },
  { name: "Rational AG" },
  { name: "Riviera Country Club" },
  { name: "Rouge Tomate" },
  { name: "San Ysidro Ranch" },
  { name: "Sherwood Country Club" },
  { name: "Shore Lodge" },
  { name: "Sofitel" },
  { name: "Squaw Creek Resort" },
  { name: "Standard Hotels" },
  { name: "Starwood Hotels" },
  { name: "TAG Restaurant Group" },
  { name: "The American Club Resort" },
  { name: "The Blennerhassett Hotel" },
  { name: "The Capital Group" },
  { name: "The Hollywood Roosevelt" },
  { name: "The Madison Club" },
  { name: "Toronto Blue Jays" },
  { name: "Turneffe Island Resort" },
  { name: "Universal Studios Hollywood" },
  { name: "University of San Diego" },
  { name: "University of West Georgia" },
  { name: "Valley Hunt Club" },
  { name: "Wedgewood Weddings" },
  { name: "Windjammer Landing" },
  { name: "Yellowstone Club" },
];

export const metadata: Metadata = {
  title: "Our Clients | Trusted Hospitality Recruiters | Global Hospitality",
  description:
    "Explore the prestigious hotel brands, casinos, universities, and private clubs that trust Global Hospitality for retained executive search and hospitality recruitment services.",
  keywords:
    "hospitality recruitment clients, hotel executive search, casino staffing partners, university hospitality hiring, luxury hospitality clients",
  openGraph: {
    title: "Our Clients | Global Hospitality Executive Search",
    description:
      "See why global brands like Four Seasons, Hilton, Harvard, and Commerce Casino rely on Global Hospitality to recruit their leadership talent.",
    url: "https://globalhospitality.com/clients",
  },
  alternates: { canonical: "https://globalhospitality.com/clients" },
};

export default function ClientList() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">Our Clients</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Trusted by the World&apos;s Best
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Global Hospitality is proud to partner with many of the world&apos;s most respected
            organizations in the hospitality industry — from luxury hotel brands and private clubs to universities and casinos.
          </p>
        </div>
      </section>

      {/* Client Grid */}
      <section className="bg-white py-20 md:py-24 px-6" aria-labelledby="clients-header">
        <h2 id="clients-header" className="sr-only">Client List</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {clients.map((client) => (
            <article
              key={client.name}
              className="flex flex-col items-center text-center p-4 bg-neutral-100 rounded-xl hover:shadow-card-hover transition-shadow duration-200"
              aria-label={`Client: ${client.name}`}
            >
              <div
                className="h-14 w-14 rounded-full bg-brand-light flex items-center justify-center text-brand-dark font-heading font-bold text-lg"
                aria-hidden="true"
              >
                {client.name
                  .split(/\s+/)
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <span className="mt-2 text-sm font-medium text-neutral-800">{client.name}</span>
            </article>
          ))}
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