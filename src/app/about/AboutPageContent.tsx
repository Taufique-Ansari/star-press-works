"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function AboutPageContent() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".ab-hero", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.3 });
      gsap.fromTo(".ab-content", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.15, scrollTrigger: { trigger: ".ab-content", start: "top 85%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="ab-hero mb-16" style={{ opacity: 0 }}>
          <p className="text-xs font-semibold text-[#1E3A5F] tracking-widest uppercase mb-4">About Us</p>
          <h1 className="font-serif text-[#111111] text-3xl sm:text-4xl md:text-5xl lg:text-[56px] leading-[1.15] max-w-3xl mb-6">Manufacturing Excellence <em className="text-[#E8590C]">Since 1991</em></h1>
          <p className="text-[#555555] text-sm md:text-base max-w-2xl leading-relaxed">STAR PRESS WORKS has started the activities in the year 1991 with the aim to cater to the needs of automobile & White goods industries.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="ab-content" style={{ opacity: 0 }}>
            <h2 className="font-serif text-[#111111] text-2xl md:text-3xl mb-6">Our Company</h2>
            <p className="text-[#555555] text-sm leading-[1.8] mb-4">Star Press Works is a leading manufacturer of Metallic (Copper, Aluminum and CRC), Rubber Gaskets & Non Asbestos Gaskets useful for Industrial and Automobile applications.</p>
            <p className="text-[#555555] text-sm leading-[1.8] mb-4">We have expanded into production of various FR & Non-FR grade polyurethane foam, EP, XLPE, Chemical cross link, Physical Cross link, EPT Beater, EPDM, Neoprene (CR), PVC Foam, Non-Woven Felt, Needle Felt, Pet Felt, Air Filter (Reticulate foam), Packing Tapes, Gaskets and PU molded Products.</p>
            <p className="text-[#555555] text-sm leading-[1.8]">These products are used in cushioning, bonding, sealing, protecting, fixing, insulation, packing, filling & splicing air filters across Automobiles, Telecommunication, Electronic & Air Conditioning industries.</p>
          </div>
          <div className="ab-content rounded-[24px] overflow-hidden h-[350px]" style={{ opacity: 0 }}>
            <img src="https://www.starpressworks.com/images/ab.png" alt="Star Press Works factory" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="ab-content rounded-[24px] overflow-hidden h-[350px] order-2 md:order-1" style={{ opacity: 0 }}>
            <img src="https://www.starpressworks.com/images/certificate.jpg" alt="ISO Certificate" className="w-full h-full object-contain bg-[#F5F5F5] p-4" />
          </div>
          <div className="ab-content order-1 md:order-2" style={{ opacity: 0 }}>
            <h2 className="font-serif text-[#111111] text-2xl md:text-3xl mb-6">EN ISO 9001:2008</h2>
            <h3 className="text-[#1E3A5F] font-semibold text-base mb-3">Quality Assurance</h3>
            <p className="text-[#555555] text-sm leading-[1.8] mb-4">Each product is subjected to strict quality control measures to ensure that only the best in terms of quality and design reaches the market. We believe that our clients know us for the quality that we provide.</p>
            <h3 className="text-[#1E3A5F] font-semibold text-base mb-3">Quality Policy</h3>
            <ul className="text-[#555555] text-sm leading-[1.8] list-disc pl-5 mb-4 space-y-1">
              <li>All inspection provided to ensure products meet customer specifications</li>
              <li>Eliminated asbestos materials — decided in 2005, fully implemented by 2008</li>
            </ul>
            <h3 className="text-[#1E3A5F] font-semibold text-base mb-3">Quality Objective</h3>
            <ul className="text-[#555555] text-sm leading-[1.8] list-disc pl-5 space-y-1">
              <li>Customer satisfaction is our priority</li>
              <li>Superior products delivering excellence and value</li>
              <li>Continuous process improvement to eliminate rejections</li>
            </ul>
          </div>
        </div>

        <div className="ab-content text-center" style={{ opacity: 0 }}>
          <h2 className="font-serif text-[#111111] text-2xl md:text-3xl mb-4">Sister Concerns</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
            <div className="bg-[#F5F5F5] rounded-[20px] p-6 border border-[#E5E5E5]">
              <h4 className="font-semibold text-[#111111] mb-2">Star Steel Traders</h4>
              <p className="text-xs text-[#999999]">Shop No 12-14, Shree Gopal Shopping Complex, Plot No 1 & 2, Shivaji Nagar, Satpur, Nashik - 422007</p>
            </div>
            <div className="bg-[#F5F5F5] rounded-[20px] p-6 border border-[#E5E5E5]">
              <h4 className="font-semibold text-[#111111] mb-2">Asteri Industries</h4>
              <p className="text-xs text-[#999999]">B Aditya, Pipeline Road, Satpur, Nashik - 422007</p>
            </div>
          </div>
          <Link href="/contact" className="group inline-flex items-center gap-2 bg-[#1E3A5F] hover:bg-[#152d4a] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300">
            Contact Us <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
