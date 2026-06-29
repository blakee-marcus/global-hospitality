import type { Metadata } from "next";
import RestaurantsContent from "@/components/RestaurantsContent";

export const metadata: Metadata = {
  title: "Restaurants | Global Hospitality",
  description: "From Michelin-starred restaurants to emerging dining concepts, Global Hospitality connects culinary and operational leadership with top restaurant brands.",
  alternates: { canonical: "https://globalhospitality.com/restaurants/" },
};

export default function RestaurantsPage() {
  return <RestaurantsContent />;
}