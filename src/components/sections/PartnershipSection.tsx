"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Factory, Cog, ShieldCheck, Truck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: ShieldCheck, title: "ISO 9001:2008 Certified", desc: "Strict quality control for every product" },
  { icon: Factory, title: "World-Class Machines", desc: "Semi-automatic precision manufacturing" },
  { icon: Cog, title: "Cost Competitive", desc: "Direct raw material sourcing, no middlemen" },
  { icon: Truck, title: "Timely Delivery", desc: "Own vehicles for 24-hour delivery service" },
];

export function PartnershipSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".ps-dark-card", { opacity: 0, x: -50, rotateY: 8 }, { opacity: 1, x: 0, rotateY: 0, duration: 1.0, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true } });
      gsap.fromTo(".ps-right", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 1.0, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true } });
      gsap.fromTo(".ps-feature", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: ".ps-features", start: "top 85%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="partnership" className="py-16 md:py-24 bg-white px-4 md:px-10">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
          <div className="ps-dark-card relative rounded-[28px] overflow-hidden min-h-[380px] md:min-h-[460px] flex flex-col justify-end p-6 md:p-8" style={{ opacity: 0 }}>
            <img src="https://www.starpressworks.com/images/m4.jpg" alt="Star Press Works manufacturing" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            <div className="relative z-10">
              <h3 className="font-serif text-white text-xl sm:text-2xl md:text-3xl leading-[1.2] mb-4">Our Strength Lies<br />in Precision & Quality</h3>
              <p className="text-white/65 text-sm leading-relaxed mb-6 max-w-sm">World-class machines, ISO certified processes, and 35+ years of manufacturing expertise.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium text-white bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">ISO 9001:2008</span>
                <span className="text-[11px] font-medium text-white bg-[#E8590C] px-3 py-1.5 rounded-full">Since 1991</span>
              </div>
            </div>
          </div>
          <div className="ps-right flex flex-col justify-center" style={{ opacity: 0 }}>
            <p className="text-xs font-semibold text-[#1E3A5F] tracking-widest uppercase mb-4">Why Choose Us</p>
            <h2 className="font-serif text-[#111111] text-2xl sm:text-3xl md:text-[38px] leading-[1.2] mb-4">Manufacturing Excellence, Guaranteed</h2>
            <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8] mb-8 max-w-md">From raw material sourcing to final inspection and delivery, we ensure the highest quality at every step.</p>
            <div className="ps-features grid grid-cols-2 gap-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="ps-feature bg-[#F5F5F5] rounded-[16px] p-4 border border-[#E5E5E5] hover:shadow-md hover:border-transparent transition-all duration-300" style={{ opacity: 0 }}>
                    <div className="w-9 h-9 rounded-full bg-[#1E3A5F]/10 flex items-center justify-center mb-3"><Icon size={16} className="text-[#1E3A5F]" /></div>
                    <p className="text-sm font-semibold text-[#111111] mb-1">{feature.title}</p>
                    <p className="text-xs text-[#999999] leading-relaxed">{feature.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
