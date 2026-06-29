import type { Metadata } from "next";
import HotelResortsContent from "@/components/HotelResortsContent";

export const metadata: Metadata = {
  title: "Hotels & Resorts | Global Hospitality",
  description: "We partner with hotel and resort brands worldwide to deliver exceptional executive talent that elevates guest experience and operational success.",
  alternates: { canonical: "https://globalhospitality.com/hotels-resorts/" },
};

export default function HotelResortsPage() {
  return <HotelResortsContent />;
}