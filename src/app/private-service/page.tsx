import type { Metadata } from "next";
import PrivateServiceContent from "@/components/PrivateServiceContent";

export const metadata: Metadata = {
  title: "Private Service | Global Hospitality",
  description: "Global Hospitality specializes in private service recruitment, delivering top-tier professionals for estates and residences with utmost discretion and professionalism.",
  alternates: { canonical: "https://globalhospitality.com/private-service-recruitment/" },
};

export default function PrivateServicePage() {
  return <PrivateServiceContent />;
}