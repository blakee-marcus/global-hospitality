import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "Global Hospitality | Executive Search Firm for Hotels, Restaurants & More",
  description: "Global Hospitality is a worldwide executive search firm specializing in hospitality recruitment for hotels, restaurants, spas, casinos, and more.",
  keywords: "hospitality recruitment, executive search firm, hotel recruiting, restaurant executive search, casino staffing, senior living hiring",
  openGraph: {
    title: "Global Hospitality | Executive Search & Recruitment",
    description: "Global Hospitality specializes in recruiting leaders for the hospitality industry including hotels, restaurants, casinos, and more.",
    url: "https://globalhospitality.com/",
    type: "website",
  },
  alternates: { canonical: "https://globalhospitality.com/" },
};

export default function HomePage() {
  return <HomeContent />;
}