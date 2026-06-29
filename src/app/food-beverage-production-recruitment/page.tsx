import type { Metadata } from "next";
import FBProductionContent from "@/components/FBProductionContent";

export const metadata: Metadata = {
  title: "Food & Beverage Production | Global Hospitality",
  description: "Global Hospitality specializes in recruiting top-tier talent for food and beverage production companies, connecting professionals to roles across the hospitality supply chain.",
  alternates: { canonical: "https://globalhospitality.com/food-beverage-production-recruitment/" },
};

export default function FBProductionPage() {
  return <FBProductionContent />;
}