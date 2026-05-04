import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductPageContent } from "@/components/sections/ProductPageContent";

export const metadata: Metadata = { title: "Engine Gaskets — Star Press Works", description: "Automobile engine soft gaskets, stainless steel, graphite, and copper gaskets." };

const products = [
  { name: "Automobile Engine Soft Gasket", image: "https://www.starpressworks.com/images/h1.jpg", features: ["High-temp resistant", "Precise fit", "Durable sealing"] },
  { name: "Stainless Steel Gasket", image: "https://www.starpressworks.com/images/h3.jpg", features: ["Corrosion resistant", "High pressure", "Long life"] },
  { name: "Graphite Gasket", image: "https://www.starpressworks.com/images/Graphite%20Gasket.jpg", features: ["High temperature", "Chemical resistant", "Flexible sealing"] },
  { name: "Copper Gasket", image: "https://www.starpressworks.com/images/inj%20gaskit/copper-gasket-.jpg", features: ["Excellent conductivity", "High pressure", "Malleable"] },
];

export default function EngineGasketsPage() {
  return (<><Navbar /><main><ProductPageContent title="Engine Gaskets" description="High-performance engine gaskets for automobile applications — soft gaskets, stainless steel, graphite, and copper gaskets engineered for precision sealing." products={products} /></main><Footer /></>);
}
