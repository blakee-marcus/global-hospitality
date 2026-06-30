import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function HotelResortsContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Hotels & Resorts",
        body: "Our legacy of hospitality recruiting began in hotels and resorts, and this sector continues to be at the core of our expertise. We work with luxury and boutique brands around the globe to place senior executives, departmental heads, and culinary leaders who drive brand excellence and guest satisfaction.",
        tagline: "Executive Search",
      }}
      cta={{
        heading: "Ready to Elevate Your Hotel Leadership?",
        body: "Contact our team to learn more about our personalized approach to executive search in the hotel and resort industry.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="20">
        <RichText>
          <p>Global Hospitality has partnered with independent and corporate hotel clients in major metropolitan cities, remote resort destinations, and everything in between. We understand the unique challenges of recruiting for properties that blend exceptional guest experiences with high performance operations.</p>
          <p>Our placements span General Managers, Executive Chefs, Directors of Operations, Sales &amp; Marketing leaders, and Spa &amp; Wellness Directors. We bring insight into the talent needs of five-star, four-diamond, and lifestyle-driven properties.</p>
          <p>Whether you are staffing a new opening, filling a key leadership vacancy, or building an elite team for a rebrand or repositioning, Global Hospitality is your trusted executive search partner.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}