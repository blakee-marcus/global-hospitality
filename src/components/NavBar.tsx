"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavBar = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const menuRef = useRef<HTMLInputElement>(null);

  const toggleDropdown = useCallback((menu: string) => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  }, []);

  const closeDropdowns = useCallback(() => setOpenDropdown(null), []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        closeDropdowns();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDropdowns();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [closeDropdowns]);

  // Close mobile menu on route change
  useEffect(() => {
    if (menuRef.current) {
      menuRef.current.checked = false;
    }
    closeDropdowns();
  }, [pathname, closeDropdowns]);

  return (
    <>
      {/* Hidden checkbox for mobile menu toggle — pure CSS, no JS needed for open/close */}
      <input
        ref={menuRef}
        type="checkbox"
        id="mobile-menu-toggle"
        className="hidden"
        aria-hidden="true"
      />

      <header className="sticky top-0 z-50 bg-brand-primary shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-white">
              Global Hospitality
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden md:flex items-center space-x-6 text-white text-sm font-medium"
              ref={dropdownRef}
            >
              <Dropdown
                label="About"
                isOpen={openDropdown === "about"}
                onToggle={() => toggleDropdown("about")}
                links={[
                  { to: "/about-us", text: "Why Global Hospitality?" },
                  { to: "/code-of-ethics", text: "Code of Ethics" },
                  { to: "/consultant-profiles", text: "Our Consultants" },
                  { to: "/gh-testimonials", text: "Testimonials" },
                  { to: "/gh-blog", text: "Blog" },
                ]}
              />
              <Dropdown
                label="What We Do"
                isOpen={openDropdown === "services"}
                onToggle={() => toggleDropdown("services")}
                links={[
                  { to: "/how-we-work", text: "Search Process" },
                  { to: "/category/area-of-expertise", text: "Areas of Expertise" },
                  { to: "/guarantee", text: "Global Guarantee" },
                  { to: "/positions-we-recruit", text: "Positions We Recruit" },
                ]}
              />
              <Link href="/client-list" className="hover:text-white">
                Client List
              </Link>
              <Link href="/proposal" className="hover:text-white">
                Start a Confidential Search
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </nav>

            {/* Mobile Toggle — label for checkbox, works without JS */}
            <label
              htmlFor="mobile-menu-toggle"
              className="md:hidden text-white focus:outline-none cursor-pointer p-2 -mr-2"
              aria-label="Toggle mobile menu"
            >
              {/* Hamburger icon — shown when menu is closed */}
              <svg className="hamburger-icon w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              {/* Close icon — shown when menu is open */}
              <svg className="close-icon w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </label>
          </div>
        </div>

        {/* Mobile Nav — CSS-only toggle via checkbox */}
        <div className="mobile-nav md:hidden">
          <div className="bg-white text-brand-primary border-t shadow-lg px-4 py-4 space-y-4 overflow-y-auto">
            <MobileSection
              title="About"
              links={[
                { to: "/about-us", text: "Why Global Hospitality?" },
                { to: "/code-of-ethics", text: "Code of Ethics" },
                { to: "/consultant-profiles", text: "Our Consultants" },
                { to: "/gh-testimonials", text: "Testimonials" },
                { to: "/gh-blog", text: "Blog" },
              ]}
            />
            <MobileSection
              title="What We Do"
              links={[
                { to: "/how-we-work", text: "Search Process" },
                { to: "/category/area-of-expertise", text: "Areas of Expertise" },
                { to: "/guarantee", text: "Global Guarantee" },
                { to: "/positions-we-recruit", text: "Positions We Recruit" },
              ]}
            />
            <div className="space-y-2">
              <Link className="block font-medium py-1" href="/client-list">Client List</Link>
              <Link className="block font-medium py-1" href="/proposal">Start a Confidential Search</Link>
              <Link className="block font-medium py-1" href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

// Reusable Dropdown component
const Dropdown = ({
  label,
  links,
  isOpen,
  onToggle,
}: {
  label: string;
  links: { to: string; text: string }[];
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="relative">
    <button
      onClick={onToggle}
      className="hover:text-white focus:outline-none"
      aria-haspopup="true"
      aria-expanded={isOpen}
    >
      {label}
    </button>
    {isOpen && (
      <div className="absolute left-0 mt-2 w-56 bg-brand-primary shadow-lg rounded-md py-2 z-50">
        {links.map((link, i) => (
          <Link key={i} href={link.to} className="block px-4 py-2 text-white hover:bg-brand-dark">
            {link.text}
          </Link>
        ))}
      </div>
    )}
  </div>
);

// Mobile accordion section
const MobileSection = ({
  title,
  links,
}: {
  title: string;
  links: { to: string; text: string }[];
}) => (
  <details className="group">
    <summary className="cursor-pointer text-sm font-semibold text-gray-700 py-1">
      {title}
    </summary>
    <div className="pl-4 pt-2 space-y-1">
      {links.map((link, i) => (
        <Link key={i} href={link.to} className="block py-1 text-sm text-brand-primary">
          {link.text}
        </Link>
      ))}
    </div>
  </details>
);

export default NavBar;