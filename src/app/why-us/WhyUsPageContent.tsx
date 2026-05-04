"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowLeft, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const commitments = [
  { title: "For Quality", items: ["World-Class Semi-Automatic Machines", "Good Training & Motivating Facility for Employees", "Deep Commitment to Customers for Long Term Business", "Ability to Benchmark Foams with the Best in Industry", "Enviable Reputation for Best-in-Class Quality"] },
  { title: "For Cost", items: ["Cost Competitive, Focused & Committed Manufacturer", "Cost Targets Through Increasing Productivity", "Reduce Cost Using Statistical Techniques (Poka Yoke/Kaizen)", "Directly Purchasing Raw Material from Manufacturers"] },
  { title: "For Delivery", items: ["Excellent Delivery Facility", "Own Vehicle & Driver for 24-Hour Service"] },
];

export function WhyUsPageContent() {
  const ref = useRef<HTMLElement>(null);
  const [openIdx, setOpenIdx] = useState(0);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".wu-hero", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.3 });
      gsap.fromTo(".wu-card", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: ".wu-cards", start: "top 85%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#1E3A5F] hover:text-[#152d4a] mb-8 transition-colors"><ArrowLeft size={14} /> Back to Home</Link>
        <div className="wu-hero mb-14" style={{ opacity: 0 }}>
          <p className="text-xs font-semibold text-[#1E3A5F] tracking-widest uppercase mb-4">Our Commitment</p>
          <h1 className="font-serif text-[#111111] text-3xl sm:text-4xl md:text-5xl leading-[1.15] max-w-3xl mb-4">Why Choose <em className="text-[#E8590C]">Star Press Works</em></h1>
          <p className="text-[#555555] text-sm md:text-base max-w-2xl leading-relaxed">Complete customer satisfaction through excellence in Quality, Cost, Delivery & Development.</p>
        </div>
        <div className="wu-cards max-w-2xl mb-16">
          {commitments.map((c, i) => (
            <div key={c.title} className="wu-card border-b border-[#E5E5E5]" style={{ opacity: 0 }}>
              <button onClick={() => setOpenIdx(openIdx === i ? -1 : i)} className="w-full flex items-center justify-between py-5 text-left">
                <h3 className="font-serif text-[#111111] text-xl">{c.title}</h3>
                <ChevronDown size={18} className={`text-[#999999] transition-transform duration-300 ${openIdx === i ? 'rotate-180' : ''}`} />
              </button>
              {openIdx === i && (
                <ul className="pb-5 space-y-2">
                  {c.items.map((item) => (<li key={item} className="text-sm text-[#555555] pl-4 flex items-start gap-2"><span className="text-[#E8590C] mt-1">•</span> {item}</li>))}
                </ul>
              )}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="wu-card bg-[#F5F5F5] rounded-[24px] p-8" style={{ opacity: 0 }}>
            <h3 className="font-serif text-[#111111] text-xl mb-4">Quality Policy</h3>
            <p className="text-[#555555] text-sm leading-[1.8]">Star Press Works is committed to Complete Customer Satisfaction Through Excellence In Quality, Cost, Delivery & Development By Complying Effectively With The Quality Management Requirements.</p>
          </div>
          <div className="wu-card bg-[#F5F5F5] rounded-[24px] p-8" style={{ opacity: 0 }}>
            <h3 className="font-serif text-[#111111] text-xl mb-4">Quality Objective</h3>
            <ul className="text-[#555555] text-sm leading-[1.8] space-y-2">
              <li>• Maintain Zero Customer Complaints</li>
              <li>• Customer Satisfaction Through Timely Delivery</li>
              <li>• Quality Products and Service</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
