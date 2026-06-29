"use client";

import Link from "next/link";
import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function CampusDiningContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Campus Dining & Services",
        body: "We specialize in placing culinary and operational leaders within campus dining and institutional service environments that value consistency and community impact.",
      }}
      cta={{
        heading: "Build a Better Campus Experience",
        body: "Connect with us to find experienced professionals who can elevate your dining program and institutional support services.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="16">
        <RichText>
          <p>Global Hospitality has decades of experience recruiting for colleges, universities, and contract food service providers. We understand the complexities of managing multi-department, high-volume dining programs while delivering on student satisfaction, nutritional goals, and operational excellence.</p>
          <p>We&apos;ve successfully placed professionals in roles such as Directors of Dining Services, Executive Chefs, Facilities Managers, and regional multi-unit operators—leaders who bring both vision and accountability to education-based operations.</p>
          <p>Whether your institution is independently managed or partners with a national provider, our recruitment team finds mission-aligned professionals who thrive in academic environments.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}