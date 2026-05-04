"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type Product = { name: string; image: string; features?: string[] };

export function ProductPageContent({ title, description, products }: { title: string; description: string; products: Product[] }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".pp-hero", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.3 });
      gsap.fromTo(".pp-card", { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ".pp-grid", start: "top 85%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#1E3A5F] hover:text-[#152d4a] mb-8 transition-colors">
          <ArrowLeft size={14} /> Back to Home
        </Link>
        <div className="pp-hero mb-14" style={{ opacity: 0 }}>
          <p className="text-xs font-semibold text-[#1E3A5F] tracking-widest uppercase mb-4">Product Range</p>
          <h1 className="font-serif text-[#111111] text-3xl sm:text-4xl md:text-5xl leading-[1.15] max-w-3xl mb-4">{title}</h1>
          <p className="text-[#555555] text-sm md:text-base max-w-2xl leading-relaxed">{description}</p>
        </div>
        <div className="pp-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.name} className="pp-card bg-white rounded-[24px] overflow-hidden border border-[#E5E5E5] hover:shadow-lg hover:border-transparent transition-all duration-300 group" style={{ opacity: 0 }}>
              <div className="relative h-48 overflow-hidden bg-[#F5F5F5]">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-[#111111] text-base mb-2">{p.name}</h3>
                {p.features && (
                  <ul className="text-xs text-[#999999] space-y-1">
                    {p.features.map((f) => (<li key={f}>• {f}</li>))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
