"use client";

import { useState } from "react";

interface ProposalRequestFormProps {
  office: "Los Angeles" | "Toronto";
}

const officeConfig = {
  "Los Angeles": {
    email: "mail@globalhospitality.com",
    phone: "626.836.1222",
    phoneTel: "+16268361222",
    company: "Global Hospitality, Inc.",
    location: "Pasadena, CA",
  },
  Toronto: {
    email: "toronto@globalhospitality.com",
    phone: "416.538.3636",
    phoneTel: "+14165383636",
    company: "Global Hospitality Search Consultants, Ltd.",
    location: "Toronto, ON",
  },
};

export default function ProposalRequestForm({ office }: ProposalRequestFormProps) {
  const config = officeConfig[office];
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    position: "",
    details: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Proposal Request — ${office} Office`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nOrganization: ${formData.organization}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nPosition: ${formData.position}\n\nDetails:\n${formData.details}`
    );
    window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  if (submitted) {
    return (
      <main className="font-body text-neutral-800">
        <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">Thank You</p>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
              Proposal Request Received
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
              Your email client should open with a pre-filled message to our {office} office.
              If it didn&apos;t open, you can reach us directly at{" "}
              <a href={`mailto:${config.email}`} className="text-brand-dark hover:underline font-medium">
                {config.email}
              </a>{" "}
              or{" "}
              <a href={`tel:${config.phoneTel}`} className="text-brand-dark hover:underline font-medium">
                {config.phone}
              </a>
              .
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">
            {office} Office
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Request a Proposal
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Tell us about your search needs and a {config.company} consultant will follow up
            promptly. Or call us directly at{" "}
            <a href={`tel:${config.phoneTel}`} className="text-brand-dark hover:underline font-medium">
              {config.phone}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="bg-white py-20 md:py-24 px-6">
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto space-y-6"
          aria-label={`Proposal request form for ${office} office`}
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="input-label">
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                placeholder="Jane Smith"
              />
            </div>
            <div>
              <label htmlFor="organization" className="input-label">
                Organization
              </label>
              <input
                id="organization"
                name="organization"
                type="text"
                autoComplete="organization"
                value={formData.organization}
                onChange={handleChange}
                className="input-field"
                placeholder="Company or property name"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="input-label">
                Email <span className="text-red-600">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="jane@example.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="input-label">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                className="input-field"
                placeholder="(555) 123-4567"
              />
            </div>
          </div>

          <div>
            <label htmlFor="position" className="input-label">
              Position to Fill
            </label>
            <select
              id="position"
              name="position"
              value={formData.position}
              onChange={handleChange}
              className="input-field"
            >
              <option value="">Select a position type</option>
              <option value="General Manager">General Manager</option>
              <option value="Director of Operations">Director of Operations</option>
              <option value="Executive Chef">Executive Chef</option>
              <option value="Director of Sales & Marketing">Director of Sales & Marketing</option>
              <option value="Spa Director">Spa Director</option>
              <option value="Food & Beverage Director">Food & Beverage Director</option>
              <option value="Other">Other (describe below)</option>
            </select>
          </div>

          <div>
            <label htmlFor="details" className="input-label">
              Tell Us About Your Search
            </label>
            <textarea
              id="details"
              name="details"
              rows={5}
              value={formData.details}
              onChange={handleChange}
              className="input-field"
              placeholder="Describe the role, timeline, and any specific requirements…"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-2">
            <button type="submit" className="btn-primary">
              Submit Proposal Request
            </button>
            <p className="text-sm text-gray-500">
              Or email{" "}
              <a href={`mailto:${config.email}`} className="text-brand-dark hover:underline">
                {config.email}
              </a>{" "}
              directly.
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}