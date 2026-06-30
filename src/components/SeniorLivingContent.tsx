import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function SeniorLivingContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Senior Living",
        body: "Global Hospitality brings a professional and compassionate approach to senior living search, placing exceptional talent in Independent and Assisted Living communities worldwide.",
        tagline: "Executive Search",
      }}
      cta={{
        heading: "Seeking Exceptional Senior Living Professionals?",
        body: "Connect with us to find dedicated professionals who align with your community's standards and expectations.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="20">
        <RichText>
          <p>Senior living residences generally provide hotel-style rooms and/or suites or apartments on a monthly basis for Independent Living and Assisted Living. In addition to safe, secure living accommodations, a full range of dining options, as well as recreational activities, physical fitness programs, field trips and medical care are provided for residents.</p>
          <p>Individuals with experience in the hospitality industry often find rewarding career opportunities in this field. Our recruiters are skilled at finding candidates well-versed in the science and art of senior markets.</p>
          <p>We place General Managers, Sales and Marketing Directors, all levels of Culinary Staff, Housekeeping Managers, Engineers, and other key support positions.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}