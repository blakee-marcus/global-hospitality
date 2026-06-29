import type { Metadata } from "next";
import SpaContent from "@/components/SpaContent";

export const metadata: Metadata = {
  title: "Spas | Global Hospitality",
  description: "Global Hospitality specializes in spa industry recruitment, providing luxury resorts and hospitality groups with experienced wellness professionals and spa directors.",
  alternates: { canonical: "https://globalhospitality.com/spas/" },
};

export default function SpasPage() {
  return <SpaContent />;
}