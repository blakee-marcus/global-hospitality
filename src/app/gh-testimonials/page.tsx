import Link from "next/link";
import type { Metadata } from "next";

const testimonials = [
  {
    quote:
      "Brian truly understands our industry's needs with his decades of experience in high-end hospitality; he has an enormous network and 'knocks on doors'! We filled 5 key leadership positions with highly qualified candidates which saved our opening right before the season began.",
    author: "Patrick D.",
  },
  {
    quote:
      "I really appreciated working with Global Hospitality. The professionalism and dedication to filling our vacant Executive Chef position by Brian was exceptional. He worked very hard to find the right fit for our hotel and did an outstanding job. Our new Executive Chef is exceeding all expectations. Thank you.",
    author: "Tony M.",
  },
  {
    quote:
      "Global Hospitality has been an excellent partner in building our management team. Working with Brian Marcus made the process smooth and efficient, and ultimately, we got an outstanding General Manager at a time when skilled talent was very difficult to find.",
    author: "Gillian",
  },
  {
    quote:
      "Thanks for another great resume. I have never worked with a recruitment company that consistently finds great talent like yours.",
    author: "Anthony R.",
  },
  {
    quote:
      "After searching on our own for months for our Executive Chef, it was wonderful to have found you! You were so responsive to our needs, great to work with and ultimately found us our perfect candidate. Thank you so much!",
    author: "Camille Z.",
  },
  {
    quote:
      "Global Hospitality deals with integrity and honesty and works diligently on behalf of their clients to ensure that they secure the best candidates. I certainly would not hesitate in recommending Global Hospitality to any employer who was seeking an Executive Search Company who puts the needs of the client first and works hard to meet their needs.",
    author: "Harry O.",
  },
  {
    quote:
      "The Briars acquired an Executive Chef through Global Hospitality Search. It was necessary for their representatives to go and seek the appropriate candidate on our behalf. We have been most satisfied with the results. The transaction was handled with integrity and fairness, and we will certainly use this company's services in the future.",
    author: "Barbara S.",
  },
  {
    quote:
      "I would like to extend my thanks and appreciation to you for the very timely and professional service you provided to us in the search and placement for this position. Your outstanding efforts have resulted in the recruitment of an ideal candidate. The Centre will not hesitate to consider utilizing the services of Global Hospitality in the future.",
    author: "Doug A.",
  },
  {
    quote:
      "Thanks to Terry and Eden, we were able to find ourselves working for one of the best companies in the USA, running their property in Belize. Their communication and determination was a great example of top-tier hospitality recruiting.",
    author: "Mary-Ann",
  },
  {
    quote:
      "Thank you so much Terry – it was a pleasure to work with you again. I have always appreciated and admired the quality you bring in presenting candidates to us.",
    author: "Tracy W.",
  },
  {
    quote:
      "I LOVE Aimee! She and I think so much alike that I think we must be related. My first call will be to you for sure!",
    author: "Shirlee G.",
  },
  {
    quote:
      "Through Eden's firm, it was completely different. Eden helped in the entire process, keeping communications open with the employer, all the way to getting an excellent offer. I highly recommend Eden and his group.",
    author: "David B.",
  },
];

export const metadata: Metadata = {
  title: "Hospitality Recruitment Testimonials | Global Hospitality",
  description:
    "Discover what clients and candidates say about working with Global Hospitality. Read real testimonials from hospitality executives, chefs, and HR leaders.",
  keywords:
    "hospitality recruiter reviews, Global Hospitality testimonials, executive search success stories, client feedback, chef placement reviews",
  openGraph: {
    title: "Global Hospitality Testimonials",
    description:
      "Real feedback from hospitality clients and candidates who have worked with Global Hospitality executive search consultants.",
    url: "https://globalhospitality.com/testimonials",
  },
  alternates: { canonical: "https://globalhospitality.com/testimonials" },
};

export default function Testimonials() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">Client Testimonials</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            What Our Clients Say
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Real feedback from hospitality leaders who have trusted Global Hospitality with their executive search.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20 md:py-24 px-6" aria-labelledby="testimonials-heading">
        <h2 id="testimonials-heading" className="sr-only">Testimonials</h2>
        <div className="max-w-4xl mx-auto space-y-8">
          {testimonials.map(({ quote, author }, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-card"
            >
              <blockquote className="text-lg text-neutral-800 leading-relaxed italic">&ldquo;{quote}&rdquo;</blockquote>
              <p className="mt-4 &mdash; {author}</p>">&mdash; {author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-accent py-16 md:py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-heading font-semibold text-brand-dark mb-6">Ready to Work With Us?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/proposal" className="btn-primary">Start a Confidential Search</Link>
            <Link href="/contact" className="btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}