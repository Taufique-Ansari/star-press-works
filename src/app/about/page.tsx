import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutPageContent } from "./AboutPageContent";

export const metadata: Metadata = { title: "About Us — Star Press Works", description: "Learn about Star Press Works, a leading manufacturer of gaskets and press parts since 1991." };

export default function AboutPage() {
  return (<><Navbar /><main><AboutPageContent /></main><Footer /></>);
}
