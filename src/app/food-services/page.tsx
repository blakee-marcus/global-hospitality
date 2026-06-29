import type { Metadata } from "next";
import FoodServicesContent from "@/components/FoodServicesContent";

export const metadata: Metadata = {
  title: "Food Services | Global Hospitality",
  description: "Global Hospitality provides strategic recruitment solutions for food service operations in cultural centers, sports venues, and institutions seeking operational excellence.",
  alternates: { canonical: "https://globalhospitality.com/food-services/" },
};

export default function FoodServicesPage() {
  return <FoodServicesContent />;
}