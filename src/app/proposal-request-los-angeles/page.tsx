import type { Metadata } from "next";
import ProposalRequestForm from "@/components/forms/ProposalRequestForm";

export const metadata: Metadata = {
  title: "Request a Proposal — Los Angeles",
  description:
    "Request a retained executive search proposal from Global Hospitality's Los Angeles office. Hospitality leadership recruitment for hotels, restaurants, private clubs, and more.",
  keywords:
    "hospitality executive search proposal Los Angeles, retained search Pasadena, hospitality recruiters California",
  openGraph: {
    title: "Request a Proposal — Los Angeles | Global Hospitality",
    description:
      "Start your executive search with Global Hospitality's Los Angeles office. Retained search for hospitality leadership roles.",
    url: "https://globalhospitality.com/proposal-request-los-angeles",
  },
  alternates: { canonical: "https://globalhospitality.com/proposal-request-los-angeles" },
};

export default function ProposalRequestLosAngeles() {
  return <ProposalRequestForm office="Los Angeles" />;
}