import type { Metadata } from "next";
import CampusDiningContent from "@/components/CampusDiningContent";

export const metadata: Metadata = {
  title: "Campus Dining & Services Recruitment | Global Hospitality",
  description: "Global Hospitality connects universities and institutions with top culinary and administrative leadership for campus dining and support services.",
  keywords: "campus dining recruitment, institutional food service, education food leadership, university dining hiring, food service director search",
  openGraph: {
    title: "Campus Dining & Services Recruitment",
    description: "Expert recruitment for campus dining and institutional food service programs, placing leaders who drive quality, safety, and student satisfaction.",
    url: "https://globalhospitality.com/campus-dining-and-campus-services/",
  },
  alternates: { canonical: "https://globalhospitality.com/campus-dining-and-campus-services/" },
};

export default function CampusDiningPage() {
  return <CampusDiningContent />;
}