import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductPageContent } from "@/components/sections/ProductPageContent";

export const metadata: Metadata = { title: "Foam Packing Gaskets — Star Press Works", description: "PU, PE, XLPE, IXPE, EPDM, PVC foam gaskets and packing solutions for industrial applications." };

const products = [
  { name: "Polyurethane (PU) Foam", image: "https://www.starpressworks.com/images/g1.jpg", features: ["Excellent cushioning", "Resistance to fatigue", "Low density"] },
  { name: "Polyethylene (PE) Foam", image: "https://www.starpressworks.com/images/g2.jpg", features: ["Excellent cushioning", "Chemical resistant", "Lightweight"] },
  { name: "Board", image: "https://www.starpressworks.com/images/g3.jpg", features: ["Rigid structure", "Thermal insulation", "Multiple densities"] },
  { name: "Air Filter Foam", image: "https://www.starpressworks.com/images/g4.jpg", features: ["Reticulated foam", "Air filtration", "Dust protection"] },
  { name: "Felt & Filter", image: "https://www.starpressworks.com/images/g5.jpg", features: ["Non-woven felt", "Needle felt", "Pet felt"] },
  { name: "EPDM Foam", image: "https://www.starpressworks.com/images/g14.jpg", features: ["Weather resistant", "UV stable", "Temperature range"] },
  { name: "EPT Sealer", image: "https://www.starpressworks.com/images/g9.jpg", features: ["Sealing applications", "Industrial grade", "Durable"] },
  { name: "PVC Foam", image: "https://www.starpressworks.com/images/g10.jpg", features: ["Chemical resistant", "Lightweight", "Versatile"] },
  { name: "Tape Adhesion", image: "https://www.starpressworks.com/images/g11.jpg", features: ["Self-adhesive", "Strong bond", "Easy application"] },
  { name: "Cured Felt", image: "https://www.starpressworks.com/images/g12.jpg", features: ["Heat treated", "Dimensional stability", "Acoustic insulation"] },
  { name: "Crosslinked Foam Gasket", image: "https://www.starpressworks.com/images/g13.jpg", features: ["Superior cushioning", "Chemical resistance", "Low density"] },
  { name: "IXPE Foam Die Cuts", image: "https://www.starpressworks.com/images/IXPE.jpg", features: ["Precision die cut", "Thermal insulation", "Moisture barrier"] },
  { name: "P.U. Foam Products", image: "https://www.starpressworks.com/images/PU.jpg", features: ["Molded products", "Custom shapes", "Various densities"] },
  { name: "Bonded Foam Products", image: "https://www.starpressworks.com/images/bonded.jpg", features: ["Recycled content", "Cost effective", "Good cushioning"] },
  { name: "XLPE Foam Products", image: "https://www.starpressworks.com/images/XLPE.jpg", features: ["Cross-linked PE", "High performance", "Thermal stability"] },
  { name: "Box Foam Packing", image: "https://www.starpressworks.com/images/BOX%20FOAM%20PACKING%20.jpg", features: ["Custom packaging", "Product protection", "Shock absorption"] },
];

export default function FoamGasketsPage() {
  return (<><Navbar /><main><ProductPageContent title="Foam Packing Gaskets" description="Complete range of FR & Non-FR grade polyurethane foam, EP, XLPE, Chemical cross link, EPDM, PVC Foam, Felt, and packing solutions for diverse industrial applications." products={products} /></main><Footer /></>);
}
