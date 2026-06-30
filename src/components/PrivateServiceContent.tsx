import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function PrivateServiceContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Private Service",
        body: "Global Hospitality brings a discreet and professional approach to private service search, placing exceptional talent in estates and residences worldwide.",
        tagline: "Executive Search",
      }}
      cta={{
        heading: "Seeking Exceptional Private Service Professionals?",
        body: "Connect with us to find dedicated professionals who align with your estate's standards and expectations.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="20">
        <RichText>
          <p>The realm of private service encompasses a diverse range of settings, from urban penthouses to sprawling countryside estates. These environments often rival luxury hotels in terms of amenities and service expectations.</p>
          <p>Our recruiters excel in understanding and fulfilling the unique and often demanding requirements of private clients. We pride ourselves on our ability to deliver tailored search solutions with the highest level of professionalism and confidentiality.</p>
          <p>Global Hospitality has successfully placed top-tier candidates in roles such as Estate Managers, Personal Chefs, Executive Housekeepers, and Chief Engineers, ensuring seamless operations and exceptional service standards.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}