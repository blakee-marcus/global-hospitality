import type { Metadata } from "next";
import ClubsContent from "@/components/ClubsContent";

export const metadata: Metadata = {
  title: "Clubs | Global Hospitality",
  description: "Global Hospitality provides private clubs with top-tier executive and departmental talent, tailored to uphold tradition, service, and innovation.",
  alternates: { canonical: "https://globalhospitality.com/clubs-2/" },
};

export default function ClubsPage() {
  return <ClubsContent />;
}