import type { Metadata } from "next";
import Link from "next/link";

const jobCategories = [
  {
    title: "C-level Hospitality Positions",
    roles: ["CEO", "CFO", "CIO", "President", "Senior Operations Corporate", "Asset Manager"],
  },
  {
    title: "Operations",
    roles: [
      "Regional/Multi-Unit General Manager",
      "General Manager",
      "Assistant General Manager",
      "Clubhouse Manager",
    ],
  },
  {
    title: "Finance",
    roles: [
      "Corporate Controller",
      "Director of Finance",
      "Controller",
      "Assistant Controller",
      "Senior Accountant",
      "Credit Manager",
      "Director of Revenue Management",
      "Revenue Manager",
      "Asset Manager/VP Asset Management",
      "Feasibility Director",
      "Regional Financial Analyst",
      "Corporate Director of Purchasing",
      "Director of Purchasing",
      "Systems Director",
      "IT Director",
    ],
  },
  {
    title: "Rooms",
    roles: [
      "Director of Rooms",
      "Front Office Manager",
      "Reservations Manager",
      "Concierge",
      "Activities Director",
      "Director of Housekeeping",
      "Director of Engineering",
      "VP of Engineering Technical Services",
      "Project Manager",
    ],
  },
  {
    title: "Food & Beverage",
    roles: [
      "Director of Food and Beverage",
      "Assistant Director of Food & Beverage",
      "Restaurant General Manager",
      "Banquet Manager/Director",
      "Beverage Manager/Director",
      "Sommelier",
      "Catering Director",
      "Catering Sales Manager",
    ],
  },
  {
    title: "Culinary",
    roles: [
      "Corporate Chef",
      "Executive Chef",
      "Executive Sous Chef",
      "Sous Chef",
      "Chef de Cuisine",
      "Chef de Partie",
      "Personal Chef",
      "Steward",
      "Restaurant Chef",
      "Kitchen Manager",
      "Production Chef",
      "Banquet Chef",
      "Pastry Chef",
    ],
  },
  {
    title: "Human Resources",
    roles: [
      "Director of Human Resources",
      "Regional Director of Human Resources",
      "Recruiter",
      "Training Manager",
    ],
  },
  {
    title: "Sales & Marketing",
    roles: [
      "Director of Sales & Marketing",
      "Director of Sales",
      "Director of Marketing",
      "Sales Managers",
      "PR",
      "Special Events Coordinator",
    ],
  },
  {
    title: "Spa",
    roles: ["Corporate Spa Director", "Spa Director", "Assistant Spa Director"],
  },
  {
    title: "Estate Positions",
    roles: ["Personal Chef", "Estate Manager"],
  },
  {
    title: "Condos & Association Management",
    roles: ["General Manager", "Multi-Property Management"],
  },
  {
    title: "University/College Campus Food Service",
    roles: [
      "Director of Food Services",
      "Director of Dining Services/Food Services",
      "Executive Chef",
      "Catering/Banquet Chef",
    ],
  },
  {
    title: "Gaming/Casino",
    roles: ["Gaming Dealers", "Gaming Associates"],
  },
];

export const metadata: Metadata = {
  title: "Hospitality Positions We Recruit | Global Hospitality Executive Search",
  description:
    "Explore the hospitality management positions Global Hospitality recruits for — from C-suite to operations, culinary, F&B, HR, sales, and beyond.",
  keywords:
    "hospitality jobs, hospitality executive search, hotel general manager jobs, executive chef jobs, resort management careers, restaurant recruiter, casino hospitality careers",
  openGraph: {
    title: "Hospitality Positions We Recruit | Global Hospitality",
    description:
      "View a comprehensive list of hospitality roles we specialize in recruiting — from C-suite to operations, culinary, F&B, HR, sales, and beyond.",
    url: "https://globalhospitality.com/job-search",
  },
  alternates: { canonical: "https://globalhospitality.com/job-search" },
};

export default function JobSearch() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">What We Do</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Positions We Recruit
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Global Hospitality is a retained executive search firm focused solely on the hospitality industry. From C-level executives to departmental directors, we recruit top talent for hotels, resorts, clubs, restaurants, casinos, and more.
          </p>
        </div>
      </section>

      {/* Positions */}
      <section className="bg-white py-20 md:py-24 px-6" aria-labelledby="positions-heading">
        <div className="max-w-5xl mx-auto">
          <p className="text-lg leading-relaxed text-neutral-800 mb-4">
            With offices in Los Angeles and Toronto, we conduct confidential searches for a wide
            range of management and leadership roles. Many high-level positions are never publicly
            posted to ensure discretion.
          </p>
          <p className="text-brand-dark font-medium mb-10">
            The following list includes examples of positions we regularly recruit for:
          </p>

          <div className="space-y-10">
            {jobCategories.map((cat, index) => (
              <div key={index}>
                <h2 className="text-xl font-heading font-semibold text-brand-dark mb-3">{cat.title}</h2>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 columns-1 sm:columns-2 gap-x-8">
                  {cat.roles.map((role, i) => (
                    <li key={i} className="break-inside-avoid">{role}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-gray-50 py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl font-heading font-semibold text-neutral-900 leading-snug italic">
            &ldquo;The Briars acquired an Executive Chef through Global Hospitality Search. It was
            necessary for their representatives to go and seek the appropriate candidate on our
            behalf. We have been most satisfied with the results. We would like to mention the
            transaction was handled with integrity and fairness, and we will certainly use this
            company&apos;s services in the future.&rdquo;
          </blockquote>
          <p className="mt-4 text-brand-dark font-medium">&mdash; Barbara S.</p>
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