import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "Executive Search for Luxury Hospitality | Global Hospitality",
  description:
    "Global Hospitality places senior executives across private clubs, hotels, resorts, and restaurants — no shortlists, only proven leaders. 30+ years experience, global network, 1-year guarantee.",
  keywords:
    "hospitality executive search, luxury hotel recruiters, private club search, restaurant executive placement, hospitality leadership, retained search firm, no shortlists",
  openGraph: {
    title: "Executive Search for Luxury Hospitality | Global Hospitality",
    description:
      "No shortlists. Only proven leaders, ready to hire. Executive search for private clubs, hotels, resorts, and restaurants with a 1-year replacement guarantee.",
    url: "https://globalhospitality.com/",
    type: "website",
  },
  alternates: { canonical: "https://globalhospitality.com/" },
};

export default function HomePage() {
  return <HomeContent />;
}