import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductPageContent } from "@/components/sections/ProductPageContent";

export const metadata: Metadata = { title: "Rubber Gaskets — Star Press Works", description: "EPDM Neoprene, cork rubber, NBR, NR, EVA, and CSM rubber gaskets for industrial sealing." };

const products = [
  { name: "Rubber Foam EPDM Neoprene", image: "https://www.starpressworks.com/images/g6.jpg", features: ["Weather resistant", "Ozone resistant", "Temperature stable"] },
  { name: "Cork Rubber Gasket", image: "https://www.starpressworks.com/images/rubber.jpg", features: ["Oil resistant", "Compressible", "Excellent sealing"] },
  { name: "Rubber Foam NBR/NR", image: "https://www.starpressworks.com/images/g7.jpg", features: ["Oil resistant", "Fuel compatible", "Industrial grade"] },
  { name: "Rubber Sponge EVA/CSM", image: "https://www.starpressworks.com/images/g8.jpg", features: ["Lightweight", "Shock absorbing", "Flexible"] },
  { name: "Rubber Gasket", image: "https://www.starpressworks.com/images/r1.jpg", features: ["Custom die-cut", "Various compounds", "Tight sealing"] },
];

export default function RubberGasketsPage() {
  return (<><Navbar /><main><ProductPageContent title="Rubber Gaskets" description="Industrial-grade rubber gaskets in EPDM Neoprene, cork rubber, NBR, NR, EVA, and CSM compounds for diverse sealing applications." products={products} /></main><Footer /></>);
}
