import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function FoodServicesContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Food Services",
        body: "From cultural institutions to sports and entertainment venues, Global Hospitality helps food service organizations source the talent they need to meet high-volume demands with quality and consistency.",
        tagline: "Executive Search",
      }}
      cta={{
        heading: "Let's Build a Stronger Food Service Team",
        body: "Connect with our search specialists to find proven leaders for your food service operations.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="20">
        <RichText>
          <p>We partner with organizations that operate in high-traffic, guest-facing environments to identify leaders who can execute on both strategy and service. These include museums, stadiums, arenas, corporate campuses, and more.</p>
          <p>Our successful placements include Food &amp; Beverage Directors, Concessions Managers, Culinary Directors, and Executive Chefs who understand how to deliver exceptional experiences under pressure.</p>
          <p>With deep insight into the operational demands of food service environments, Global Hospitality brings a personalized, responsive approach to executive search across institutional and contract-managed settings.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}