import { Navbar } from "@/components/layout/Navbar"; // Rebuild trigger: 1714827415
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnersBar } from "@/components/sections/PartnersBar";
import { ProduceSection } from "@/components/sections/ProduceSection";
import { StoryInfraSection } from "@/components/sections/StoryInfraSection";
import { PartnershipSection } from "@/components/sections/PartnershipSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { AboutSection } from "@/components/sections/AboutSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PartnersBar />
        <AboutSection />
        <ProduceSection />
        <StoryInfraSection />
        <PartnershipSection />
        <ProcessSection />
        <TestimonialsSection />
        <CertificationsSection />
      </main>
      <Footer />
    </>
  );
}
