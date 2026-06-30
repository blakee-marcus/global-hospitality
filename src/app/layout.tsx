import type { Metadata } from "next";
import { Roboto_Slab, Open_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import NavBar from "@/components/NavBar";
import ScrollToTop from "@/components/layout/ScrollToTop";
import "./globals.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Global Hospitality | Executive Search Firm for Hotels, Restaurants & More",
    template: "%s | Global Hospitality",
  },
  description:
    "Global Hospitality is a retained executive search firm specializing in hospitality leadership recruitment — hotels, resorts, private clubs, restaurants, casinos, and more. 30+ years experience, global network, 1-year replacement guarantee.",
  keywords:
    "hospitality executive search, retained search firm, hotel recruitment, restaurant executive search, casino staffing, senior living hiring, private club search",
  openGraph: {
    title: "Global Hospitality | Executive Search & Recruitment",
    description:
      "Retained executive search for hospitality leadership. No shortlists — only proven leaders, ready to hire. 30+ years, global network, 1-year guarantee.",
    url: "https://globalhospitality.com/",
    type: "website",
    siteName: "Global Hospitality",
  },
  metadataBase: new URL("https://globalhospitality.com"),
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://globalhospitality.com/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Global Hospitality",
  url: "https://globalhospitality.com",
  description:
    "Retained executive search firm specializing in hospitality leadership recruitment.",
  foundingDate: "1992",
  address: [
    {
      "@type": "PostalAddress",
      addressLocality: "Pasadena",
      addressRegion: "CA",
      postalCode: "91107",
      addressCountry: "US",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "Toronto",
      addressRegion: "ON",
      addressCountry: "CA",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+1-626-836-1222",
      contactType: "sales",
      areaServed: "US",
    },
    {
      "@type": "ContactPoint",
      telephone: "+1-416-538-3636",
      contactType: "sales",
      areaServed: "CA",
    },
  ],
  sameAs: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${robotoSlab.variable} ${openSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased text-gray-900 font-body">
        <NavBar />
        {children}
        <footer className="bg-neutral-900 text-gray-300 py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              <div>
                <p className="text-2xl font-heading font-bold text-white mb-4">Global Hospitality</p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Retained executive search for hospitality leadership. 30+ years placing proven leaders across hotels, resorts, clubs, restaurants, and more.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">About</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="/about-us" className="hover:text-white transition-colors">Why Global Hospitality?</a></li>
                  <li><a href="/code-of-ethics" className="hover:text-white transition-colors">Code of Ethics</a></li>
                  <li><a href="/consultant-profiles" className="hover:text-white transition-colors">Our Consultants</a></li>
                  <li><a href="/gh-testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
                  <li><a href="/client-list" className="hover:text-white transition-colors">Client List</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">What We Do</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="/how-we-work" className="hover:text-white transition-colors">Search Process</a></li>
                  <li><a href="/category/area-of-expertise" className="hover:text-white transition-colors">Areas of Expertise</a></li>
                  <li><a href="/guarantee" className="hover:text-white transition-colors">Global Guarantee</a></li>
                  <li><a href="/positions-we-recruit" className="hover:text-white transition-colors">Positions We Recruit</a></li>
                  <li><a href="/candidates" className="hover:text-white transition-colors">For Candidates</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h3>
                <ul className="space-y-2 text-sm">
                  <li>Los Angeles: 626.836.1222</li>
                  <li>Toronto: 416.538.3636</li>
                  <li><a href="mailto:mail@globalhospitality.com" className="hover:text-white transition-colors">mail@globalhospitality.com</a></li>
                  <li className="pt-2"><a href="/proposal" className="inline-block bg-brand-primary text-white px-4 py-2 rounded-full text-sm hover:bg-brand-dark transition-colors">Start a Confidential Search</a></li>
                </ul>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
              <p>&copy; {new Date().getFullYear()} Global Hospitality, Inc. All rights reserved.</p>
              <p className="mt-2 md:mt-0">Retained Executive Search · Since 1992</p>
            </div>
          </div>
        </footer>
        <ScrollToTop />
        <Analytics />
      </body>
    </html>
  );
}