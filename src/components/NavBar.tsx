"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const aboutLinks = [
  { to: "/about-us", text: "Why Global Hospitality?" },
  { to: "/code-of-ethics", text: "Code of Ethics" },
  { to: "/consultant-profiles", text: "Our Consultants" },
  { to: "/gh-testimonials", text: "Testimonials" },
  { to: "/gh-blog", text: "Blog" },
];

const servicesLinks = [
  { to: "/how-we-work", text: "Search Process" },
  { to: "/category/area-of-expertise", text: "Areas of Expertise" },
  { to: "/guarantee", text: "Global Guarantee" },
  { to: "/positions-we-recruit", text: "Positions We Recruit" },
];

export default function NavBar() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLInputElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    if (menuRef.current) {
      menuRef.current.checked = false;
    }
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-brand-primary shadow-md">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="text-2xl font-heading font-bold text-white"
            aria-label="Global Hospitality — Home"
          >
            Global Hospitality
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 text-white text-sm font-medium">
            <Dropdown label="About" links={aboutLinks} />
            <Dropdown label="What We Do" links={servicesLinks} />
            <Link href="/client-list" className="hover:text-white transition-colors">
              Client List
            </Link>
            <Link href="/proposal" className="hover:text-white transition-colors">
              Start a Confidential Search
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden text-white p-2 -mr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setMobileOpen((prev) => !prev);
            }}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/20 pb-4">
            <MobileSection title="About" links={aboutLinks} />
            <MobileSection title="What We Do" links={servicesLinks} />
            <div className="space-y-1 px-4 pt-2">
              <Link className="block font-medium py-1 text-white" href="/client-list">Client List</Link>
              <Link className="block font-medium py-1 text-white" href="/proposal">Start a Confidential Search</Link>
              <Link className="block font-medium py-1 text-white" href="/contact">Contact</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

function Dropdown({
  label,
  links,
}: {
  label: string;
  links: { to: string; text: string }[];
}) {
  return (
    <div className="relative group">
      <button
        className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-haspopup="true"
      >
        {label}
      </button>
      <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
        <div className="w-56 bg-brand-primary shadow-lg rounded-md py-2">
          {links.map((link) => (
            <Link
              key={link.to}
              href={link.to}
              className="block px-4 py-2 text-white hover:bg-brand-dark transition-colors"
            >
              {link.text}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileSection({
  title,
  links,
}: {
  title: string;
  links: { to: string; text: string }[];
}) {
  return (
    <details className="group">
      <summary className="cursor-pointer text-sm font-semibold text-white py-2 px-4">
        {title}
      </summary>
      <div className="pl-8 pb-2 space-y-1">
        {links.map((link) => (
          <Link key={link.to} href={link.to} className="block py-1 text-sm text-white/90 hover:text-white">
            {link.text}
          </Link>
        ))}
      </div>
    </details>
  );
}