import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "Retained Executive Search for Hospitality | Global Hospitality",
  description:
    "Global Hospitality — retained executive search for hospitality leadership. No shortlists, only proven leaders. Hotels, resorts, private clubs, restaurants. 30+ years, global network, 1-year guarantee.",
  keywords:
    "retained executive search, hospitality executive search, luxury hotel recruiters, private club search, restaurant executive placement, hospitality leadership, retained search firm, no shortlists",
  openGraph: {
    title: "Retained Executive Search for Hospitality | Global Hospitality",
    description:
      "No shortlists. Only proven leaders, ready to hire. Retained executive search for private clubs, hotels, resorts, and restaurants with a 1-year replacement guarantee.",
    url: "https://globalhospitality.com/",
    type: "website",
  },
  alternates: { canonical: "https://globalhospitality.com/" },
};

export default function HomePage() {
  return <HomeContent />;
}