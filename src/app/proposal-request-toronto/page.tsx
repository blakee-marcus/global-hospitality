import type { Metadata } from "next";
import ProposalRequestForm from "@/components/forms/ProposalRequestForm";

export const metadata: Metadata = {
  title: "Request a Proposal — Toronto",
  description:
    "Request a retained executive search proposal from Global Hospitality's Toronto office. Hospitality leadership recruitment for hotels, restaurants, private clubs, and more.",
  keywords:
    "hospitality executive search proposal Toronto, retained search Ontario, hospitality recruiters Canada",
  openGraph: {
    title: "Request a Proposal — Toronto | Global Hospitality",
    description:
      "Start your executive search with Global Hospitality's Toronto office. Retained search for hospitality leadership roles.",
    url: "https://globalhospitality.com/proposal-request-toronto",
  },
  alternates: { canonical: "https://globalhospitality.com/proposal-request-toronto" },
};

export default function ProposalRequestToronto() {
  return <ProposalRequestForm office="Toronto" />;
}