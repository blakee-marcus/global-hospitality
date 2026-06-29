import type { Metadata } from "next";
import { Roboto_Slab, Open_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import NavBar from "@/components/NavBar";
import "./globals.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Global Hospitality | Executive Search Firm for Hotels, Restaurants & More",
  description:
    "Global Hospitality is a worldwide executive search firm specializing in hospitality recruitment for hotels, restaurants, spas, casinos, and more.",
  keywords:
    "hospitality recruitment, executive search firm, hotel recruiting, restaurant executive search, casino staffing, senior living hiring",
  openGraph: {
    title: "Global Hospitality | Executive Search & Recruitment",
    description:
      "Global Hospitality specializes in recruiting leaders for the hospitality industry including hotels, restaurants, casinos, and more.",
    url: "https://globalhospitality.com/",
    type: "website",
  },
  metadataBase: new URL("https://globalhospitality.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${robotoSlab.variable} ${openSans.variable}`}>
      <body className="antialiased text-gray-900">
        <NavBar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}