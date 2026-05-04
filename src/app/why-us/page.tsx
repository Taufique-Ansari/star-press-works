import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhyUsPageContent } from "./WhyUsPageContent";

export const metadata: Metadata = { title: "Why Choose Us — Star Press Works", description: "Quality, cost, and delivery commitments from Star Press Works." };

export default function WhyUsPage() {
  return (<><Navbar /><main><WhyUsPageContent /></main><Footer /></>);
}
