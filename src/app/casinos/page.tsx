import type { Metadata } from "next";
import CasinosContent from "@/components/CasinosContent";

export const metadata: Metadata = {
  title: "Casinos | Global Hospitality",
  description: "Global Hospitality provides executive recruitment for diverse casino operations worldwide, delivering leadership talent attuned to the unique demands of the gaming industry.",
  alternates: { canonical: "https://globalhospitality.com/casino-recruitment/" },
};

export default function CasinosPage() {
  return <CasinosContent />;
}