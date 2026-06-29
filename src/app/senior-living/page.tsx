import type { Metadata } from "next";
import SeniorLivingContent from "@/components/SeniorLivingContent";

export const metadata: Metadata = {
  title: "Senior Living | Global Hospitality",
  description: "Global Hospitality specializes in senior living recruitment, placing experienced professionals in Independent and Assisted Living communities worldwide.",
  alternates: { canonical: "https://globalhospitality.com/senior-living-2/" },
};

export default function SeniorLivingPage() {
  return <SeniorLivingContent />;
}