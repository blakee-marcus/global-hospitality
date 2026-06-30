import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function RestaurantsContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Restaurants & Culinary",
        body: "Global Hospitality places high-impact leaders across the full spectrum of restaurant concepts, from Michelin-starred fine dining establishments to fast-growing casual dining and fast-casual groups.",
        tagline: "Executive Search",
      }}
      cta={{
        heading: "Looking for Leadership in the Kitchen or the Boardroom?",
        body: "Let us help you find dynamic culinary and operational leaders to take your restaurant concept to the next level.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="20">
        <RichText>
          <p>We understand that success in the restaurant industry depends on creative vision, consistent execution, and efficient management. That's why we focus on recruiting forward-thinking executives and culinary professionals who can lead with innovation and excellence.</p>
          <p>Our experience includes placing key talent in roles such as Executive Chef, Director of Operations, General Manager, Culinary Director, and Chief Marketing Officer. We support both independent operators and multi-unit restaurant groups in building strong, sustainable leadership teams.</p>
          <p>With a pulse on food and beverage trends and a deep network in hospitality, Global Hospitality helps restaurant brands stay ahead in a competitive and ever-evolving landscape.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}