import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MachinesPageContent } from "./MachinesPageContent";

export const metadata: Metadata = { title: "Our Machines — Star Press Works", description: "World-class semi-automatic manufacturing machines for precision gasket and press part production." };

export default function MachinesPage() {
  return (<><Navbar /><main><MachinesPageContent /></main><Footer /></>);
}
