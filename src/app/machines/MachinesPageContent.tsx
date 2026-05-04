"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const machines = [
  { image: "https://www.starpressworks.com/images/m1.jpg" },
  { image: "https://www.starpressworks.com/images/m2.jpg" },
  { image: "https://www.starpressworks.com/images/m3.jpg" },
  { image: "https://www.starpressworks.com/images/m4.jpg" },
  { image: "https://www.starpressworks.com/images/m5.jpg" },
  { image: "https://www.starpressworks.com/images/m6.jpg" },
  { image: "https://www.starpressworks.com/images/m7.jpg" },
  { image: "https://www.starpressworks.com/images/m8.jpg" },
];

export function MachinesPageContent() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".mc-hero", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.3 });
      gsap.fromTo(".mc-card", { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ".mc-grid", start: "top 85%", once: true } });
      gsap.fromTo(".mc-flow", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".mc-flow", start: "top 85%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#1E3A5F] hover:text-[#152d4a] mb-8 transition-colors"><ArrowLeft size={14} /> Back to Home</Link>
        <div className="mc-hero mb-14" style={{ opacity: 0 }}>
          <p className="text-xs font-semibold text-[#1E3A5F] tracking-widest uppercase mb-4">Our Equipment</p>
          <h1 className="font-serif text-[#111111] text-3xl sm:text-4xl md:text-5xl leading-[1.15] max-w-3xl mb-4">World-Class <em className="text-[#E8590C]">Manufacturing Machines</em></h1>
          <p className="text-[#555555] text-sm md:text-base max-w-2xl leading-relaxed">Our facility is equipped with semi-automatic precision machines for cutting, stamping, pressing, and forming operations.</p>
        </div>
        <div className="mc-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {machines.map((m, i) => (
            <div key={i} className="mc-card rounded-[24px] overflow-hidden border border-[#E5E5E5] hover:shadow-lg hover:border-transparent transition-all duration-300 group" style={{ opacity: 0 }}>
              <div className="relative h-56 overflow-hidden bg-[#F5F5F5]">
                <img src={m.image} alt={`Machine ${i + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          ))}
        </div>
        <div className="mc-flow text-center" style={{ opacity: 0 }}>
          <h2 className="font-serif text-[#111111] text-2xl md:text-3xl mb-8">Manufacturing Process Flow Chart</h2>
          <div className="max-w-3xl mx-auto rounded-[24px] overflow-hidden border border-[#E5E5E5] bg-white p-4">
            <img src="https://www.starpressworks.com/images/flow.png" alt="Manufacturing Process Flow Chart" className="w-full h-auto object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}
