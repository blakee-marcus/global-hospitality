import Link from "next/link";
import type { Metadata } from "next";

const blogPosts = [
  {
    title: "What's in a name?",
    author: "",
    excerpt:
      "We are all in the name business, it is the core of what makes a club a club. We all think that our staff use",
    path: "#",
  },
  {
    title: "Get Engaged (Part II)",
    author: "By Brian Marcus",
    excerpt:
      "Last blog we covered Staff Engagement and the Divisional Forum. This blog takes another best practice that worked for me",
    path: "#",
  },
  {
    title: "Get Engaged (Part I)",
    author: "By Brian Marcus",
    excerpt:
      "Employee satisfaction means nothing anymore. It is just not enough to have satisfied or even very satisfied staff; everyone does!",
    path: "#",
  },
  {
    title: "Get read…",
    author: "By Brian Marcus",
    excerpt:
      "In our offices we see thousands of resumes; everything from the good to the bad to the ugly! So, what makes a",
    path: "#",
  },
  {
    title: "Scheduling a Millennial",
    author: "By Brian Marcus",
    excerpt:
      "I remember when I was just starting out in my career, every two weeks I would check the hand-written schedule with red",
    path: "#",
  },
  {
    title: "Your Resume…Does It Have The Right Stuff?",
    author: "By Eden Slegr, President, Global Hospitality, Inc.",
    excerpt:
      "In the world of executive recruitment, a resume should make us want to get on the phone and",
    path: "#",
  },
  {
    title: "Telephone Interview Tips",
    author: "By Eden Slegr, President, Global Hospitality, Inc.",
    excerpt:
      "If you are actively job searching, be prepared for a phone interview at a moment's notice! You never",
    path: "#",
  },
  {
    title: "The Best Interview Tips",
    author: "By Eden Slegr, President, Global Hospitality",
    excerpt:
      "You've finally landed an interview with the company of your dreams! Here's how to make a great first impression!",
    path: "#",
  },
];

export const metadata: Metadata = {
  title: "Hospitality Recruitment Insights & Career Advice | Global Hospitality Blog",
  description:
    "Stay updated with the latest hiring trends, resume tips, and executive recruitment insights from the Global Hospitality team. Learn how to land top roles in hospitality.",
  keywords:
    "hospitality blog, executive search tips, resume tips, hotel management hiring, restaurant recruiting, global hospitality careers",
  openGraph: {
    title: "Global Hospitality Blog | Insights & Recruitment Tips",
    description:
      "Explore our blog for expert career advice, interview tips, and insights into hospitality recruitment.",
    url: "https://globalhospitality.com/blog",
  },
  alternates: { canonical: "https://globalhospitality.com/blog" },
};

export default function Blog() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Global Hospitality Blog
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Thought leadership, recruitment tips, and hiring insights for hospitality professionals.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-white py-20 md:py-24 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-neutral-100 p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-shadow duration-200"
            >
              <h2 className="text-xl font-heading font-semibold text-brand-dark mb-2">{post.title}</h2>
              {post.author && (
                <p className="text-sm text-gray-500 mb-2 italic">{post.author}</p>
              )}
              <p className="text-gray-700 text-sm mb-4 leading-relaxed">{post.excerpt}…</p>
              <Link
                href={post.path}
                className="text-brand-dark font-medium hover:underline text-sm"
                aria-label={`Read full blog post: ${post.title}`}
              >
                Read More →
              </Link>
            </article>
          ))}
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