import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function FBProductionContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Food & Beverage Production",
        body: "Global Hospitality connects food and beverage production companies with exceptional talent, ensuring seamless integration within the hospitality supply chain.",
        tagline: "Executive Search",
      }}
      cta={{
        heading: "Seeking Top Talent in Food & Beverage Production?",
        body: "Partner with us to find professionals who align with your production goals and uphold the highest standards in the industry.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="20">
        <RichText>
          <p>Food and beverage production companies that provide kitchen, bar, and retail stock for preparation and consumption are integral to the hospitality industry supply chain.</p>
          <p>Food and beverage production can be an attractive career move because the required skillsets may be transferable from other hospitality sectors or different industries altogether.</p>
          <p>F&amp;B production roles we place range from C-suite and managerial to technical, operational, marketing, and financial.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}