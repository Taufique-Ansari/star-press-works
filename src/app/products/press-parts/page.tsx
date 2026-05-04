import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductPageContent } from "@/components/sections/ProductPageContent";

export const metadata: Metadata = { title: "Press Parts — Star Press Works", description: "Flange gaskets, brackets, metal gaskets, and copper gaskets — precision stamped components." };

const products = [
  { name: "Flange Gasket", image: "https://www.starpressworks.com/images/FLANGE-GASKET.jpg", features: ["Precision stamped", "Tight seal", "Various sizes"] },
  { name: "Bracket", image: "https://www.starpressworks.com/images/bracket.jpg", features: ["Custom shapes", "High strength", "Durable finish"] },
  { name: "Metal Gasket", image: "https://www.starpressworks.com/images/METAL-GASKET.jpg", features: ["CRC/Aluminum/Copper", "High pressure", "Industrial grade"] },
  { name: "Copper Gasket", image: "https://www.starpressworks.com/images/copper-gasket-.jpg", features: ["Excellent conductivity", "Malleable", "Custom sizes"] },
];

export default function PressPartsPage() {
  return (<><Navbar /><main><ProductPageContent title="Press Parts" description="Precision stamped and formed press parts including flange gaskets, brackets, metal gaskets, and copper gaskets for industrial applications." products={products} /></main><Footer /></>);
}
