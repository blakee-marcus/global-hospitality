import { IndustryLayout } from "@/components/page";
import { Section } from "@/components/layout";
import { RichText } from "@/components/content";

export default function CasinosContent() {
  return (
    <IndustryLayout
      hero={{
        heading: "Casinos",
        body: "From Las Vegas to riverboats, tribal casinos, and racetracks, Global Hospitality connects gaming operations with leaders who understand the fast-paced, entertainment-driven world of casinos.",
        tagline: "Executive Search",
      }}
      cta={{
        heading: "Ready to Staff Your Casino with Proven Leaders?",
        body: "Contact us to find experienced professionals who bring operational excellence and guest satisfaction to your gaming venue.",
        primaryAction: { label: "Request a Proposal", href: "/proposal" },
        secondaryAction: { label: "Contact Us", href: "/contact" },
      }}
    >
      <Section bg="white" py="20">
        <RichText>
          <p>Casino management roles often mirror hotel leadership in title, but the guest experience and operational focus differ significantly. Casinos are immersive entertainment environments where food, beverage, gaming, and nightlife converge.</p>
          <p>We recruit for a wide range of casino formats — including dockside, tribal, limited-stakes, and land-based venues — each with distinct regulatory and cultural considerations. Our placements include General Managers, Directors of Gaming Operations, Executive Chefs, Security Directors, and VIP Services Managers.</p>
          <p>Our recruiters understand the nuances of casino hospitality, from compliance and customer engagement to high-volume service and entertainment integration. We deliver candidates who thrive in high-energy, guest-centric environments.</p>
        </RichText>
      </Section>
    </IndustryLayout>
  );
}