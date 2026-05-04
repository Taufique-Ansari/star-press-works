import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactPageContent } from "./ContactPageContent";

export const metadata: Metadata = { title: "Contact Us — Star Press Works", description: "Get in touch with Star Press Works for gaskets, press parts, and industrial sealing solutions." };

export default function ContactPage() {
  return (<><Navbar /><main><ContactPageContent /></main><Footer /></>);
}
