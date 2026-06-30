import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function ClubsContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Private Clubs",
        body: "We are proud to serve the private club sector with personalized search services that deliver experienced, service-oriented professionals who uphold the highest standards of excellence.",
        tagline: "Executive Search",
      }}
      cta={{
        heading: "Let's Find Your Next Club Leader",
        body: "Reach out to our team for trusted, confidential search support in the private club industry.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="20">
        <RichText>
          <p>From exclusive golf and country clubs to yacht and city clubs, we understand the culture, tradition, and member expectations that define these unique environments. Our approach is discreet, tailored, and consultative — reflecting the standards of the clubs we serve.</p>
          <p>We have successfully placed General Managers, Clubhouse Managers, Executive Chefs, Directors of Membership, and other key departmental leaders. Our candidates are vetted not just for their experience, but for their ability to build relationships, maintain discretion, and exceed expectations in high-touch settings.</p>
          <p>Global Hospitality's deep relationships in the private club space allow us to present top talent that aligns with your club's values and vision.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}