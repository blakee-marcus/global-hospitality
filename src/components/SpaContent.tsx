import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function SpaContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Spas & Wellness",
        body: "Global Hospitality brings deep expertise in recruiting spa and wellness leaders who elevate guest experiences at luxury resorts, hotels, and wellness destinations.",
        tagline: "Executive Search",
      }}
      cta={{
        heading: "Ready to Hire Spa and Wellness Leaders?",
        body: "Reach out today to find dedicated professionals who align with your brand's wellness philosophy and operational goals.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="20">
        <RichText>
          <p>As the wellness industry grows and evolves, spa environments demand leaders who can innovate, inspire, and deliver exceptional service. Our search process prioritizes candidates with a balance of operational strength and a passion for holistic well-being.</p>
          <p>We've placed Spa Directors, Lead Therapists, Spa Managers, and Wellness Executives across five-star resorts, hotel spas, private clubs, and cruise lines. These professionals bring not only technical expertise but also leadership skills that drive staff engagement and guest satisfaction.</p>
          <p>Our industry knowledge ensures that we understand the nuances of spa staffing, including licensing, brand standards, and wellness trends that shape modern experiences.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}