"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowLeft, MapPin, Phone, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const offices = [
  { name: "Star Press Works (HQ)", address: "Gat No 249/2, Plot No 22, Kharabwadi, Talegaon-Chakan Road, Chakan, Pune - 410501" },
  { name: "Star Steel Traders", address: "Shop No 12-14, Shree Gopal Shopping Complex, Plot No 1 & 2, Shivaji Nagar, Satpur, Nashik - 422007" },
  { name: "Asteri Industries", address: "B Aditya, Pipeline Road, Satpur, Nashik - 422007" },
];

export function ContactPageContent() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".ct-hero", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.3 });
      gsap.fromTo(".ct-item", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: ".ct-grid", start: "top 85%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#1E3A5F] hover:text-[#152d4a] mb-8 transition-colors"><ArrowLeft size={14} /> Back to Home</Link>
        <div className="ct-hero mb-14" style={{ opacity: 0 }}>
          <p className="text-xs font-semibold text-[#1E3A5F] tracking-widest uppercase mb-4">Contact</p>
          <h1 className="font-serif text-[#111111] text-3xl sm:text-4xl md:text-5xl leading-[1.15] max-w-3xl mb-4">Get In <em className="text-[#E8590C]">Touch</em></h1>
          <p className="text-[#555555] text-sm md:text-base max-w-2xl leading-relaxed">Reach out to us for enquiries, quotations, or to discuss your industrial gasket and press part requirements.</p>
        </div>

        <div className="ct-grid grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="ct-item flex items-start gap-4 mb-8" style={{ opacity: 0 }}>
              <div className="w-10 h-10 rounded-full bg-[#1E3A5F]/10 flex items-center justify-center flex-shrink-0"><Phone size={16} className="text-[#1E3A5F]" /></div>
              <div>
                <h3 className="font-semibold text-[#111111] mb-1">Call Us</h3>
                <p className="text-sm text-[#555555]"><a href="tel:+919766273669" className="hover:text-[#1E3A5F] transition-colors">(+91) 9766273669</a></p>
                <p className="text-sm text-[#555555]"><a href="tel:+919881786120" className="hover:text-[#1E3A5F] transition-colors">(+91) 9881786120</a></p>
              </div>
            </div>
            <div className="ct-item flex items-start gap-4 mb-8" style={{ opacity: 0 }}>
              <div className="w-10 h-10 rounded-full bg-[#1E3A5F]/10 flex items-center justify-center flex-shrink-0"><Mail size={16} className="text-[#1E3A5F]" /></div>
              <div>
                <h3 className="font-semibold text-[#111111] mb-1">Email</h3>
                <p className="text-sm text-[#555555]"><a href="mailto:starpressworks@gmail.com" className="hover:text-[#1E3A5F] transition-colors">starpressworks@gmail.com</a></p>
                <p className="text-sm text-[#555555]"><a href="mailto:info@starpresswork.com" className="hover:text-[#1E3A5F] transition-colors">info@starpresswork.com</a></p>
              </div>
            </div>
            <div className="ct-item flex items-start gap-4" style={{ opacity: 0 }}>
              <div className="w-10 h-10 rounded-full bg-[#1E3A5F]/10 flex items-center justify-center flex-shrink-0"><MapPin size={16} className="text-[#1E3A5F]" /></div>
              <div>
                <h3 className="font-semibold text-[#111111] mb-1">Main Office</h3>
                <p className="text-sm text-[#555555]">Gat No 249/2, Plot No 22, Kharabwadi, Talegaon-Chakan Road, Chakan, Pune - 410501</p>
              </div>
            </div>
          </div>
          <div className="ct-item" style={{ opacity: 0 }}>
            <div className="bg-white rounded-[24px] border border-[#E5E5E5] p-6 md:p-8">
              <h3 className="font-serif text-[#111111] text-xl mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-[#E5E5E5] text-sm outline-none focus:border-[#1E3A5F] transition-colors" />
                <input type="email" placeholder="Your Email" className="w-full px-4 py-3 rounded-xl border border-[#E5E5E5] text-sm outline-none focus:border-[#1E3A5F] transition-colors" />
                <input type="text" placeholder="Subject" className="w-full px-4 py-3 rounded-xl border border-[#E5E5E5] text-sm outline-none focus:border-[#1E3A5F] transition-colors" />
                <textarea placeholder="Your Message" rows={4} className="w-full px-4 py-3 rounded-xl border border-[#E5E5E5] text-sm outline-none focus:border-[#1E3A5F] transition-colors resize-none" />
                <button type="submit" className="w-full bg-[#E8590C] hover:bg-[#C74B0A] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors duration-200">Send Message</button>
              </form>
            </div>
          </div>
        </div>

        <div className="ct-item mb-16" style={{ opacity: 0 }}>
          <h2 className="font-serif text-[#111111] text-2xl md:text-3xl mb-8 text-center">Our Locations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {offices.map((o) => (
              <div key={o.name} className="bg-[#F5F5F5] rounded-[20px] p-6 border border-[#E5E5E5]">
                <h4 className="font-semibold text-[#111111] mb-2 text-sm">{o.name}</h4>
                <p className="text-xs text-[#999999] leading-relaxed">{o.address}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="ct-item rounded-[24px] overflow-hidden border border-[#E5E5E5]" style={{ opacity: 0 }}>
          <iframe
            src="https://maps.google.com/maps?q=20.000053,73.736889&z=16&output=embed"
            width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade" title="Star Press Works Location"
          />
        </div>
      </div>
    </section>
  );
}
