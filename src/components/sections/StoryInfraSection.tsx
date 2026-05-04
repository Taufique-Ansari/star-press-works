"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function StoryInfraSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Row 1: text slides in from left, image from right
      gsap.fromTo(
        ".story-text",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".story-row",
            start: "top 78%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".story-img",
        { opacity: 0, x: 50, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".story-row",
            start: "top 78%",
            once: true,
          },
        }
      );

      // Row 2: image slides in from left, text from right
      gsap.fromTo(
        ".infra-img",
        { opacity: 0, x: -50, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".infra-row",
            start: "top 78%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".infra-text",
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".infra-row",
            start: "top 78%",
            once: true,
          },
        }
      );

      // Subtle parallax on images
      gsap.to(".story-img img", {
        y: -30,
        scrollTrigger: {
          trigger: ".story-row",
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
      gsap.to(".infra-img img", {
        y: -30,
        scrollTrigger: {
          trigger: ".infra-row",
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-white px-4 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto space-y-16 md:space-y-24">
        {/* ═══════════ ROW 1: About Star Press Works ═══════════ */}
        <div className="story-row grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Text */}
          <div className="story-text" style={{ opacity: 0 }}>
            <p className="text-xs font-semibold text-[#1E3A5F] tracking-widest uppercase mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-[#111111] text-2xl sm:text-3xl md:text-[38px] leading-[1.2] mb-6">
              About Star Press Works
            </h2>
            <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8] mb-5">
              Star Press Works has been delivering manufacturing excellence since
              1991, catering to the needs of automobile & white goods industries.
              We are a leading manufacturer of Metallic (Copper, Aluminum and
              CRC), Rubber Gaskets & Non-Asbestos Gaskets useful for Industrial
              and Automobile applications.
            </p>
            <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8] mb-8">
              We have expanded into production of various FR & Non-FR grade
              polyurethane foam, EP, XLPE, Chemical cross link, EPDM, PVC Foam,
              Needle Felt, Pet Felt, and PU molded Products used in Automobiles,
              Telecommunication, Electronic & Air Conditioning industries.
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 bg-[#1E3A5F] hover:bg-[#152d4a] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(30,58,95,0.25)]"
            >
              Our Story
              <ArrowRight
                size={15}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </div>

          {/* Right: Image */}
          <div
            className="story-img rounded-[24px] overflow-hidden h-[320px] md:h-[420px]"
            style={{ opacity: 0 }}
          >
            <img
              src="https://www.starpressworks.com/images/banner1.jpg"
              alt="Star Press Works manufacturing facility"
              className="w-full h-[120%] object-cover object-center"
            />
          </div>
        </div>

        {/* ═══════════ ROW 2: Infrastructure & Technology ═══════════ */}
        <div className="infra-row grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Image */}
          <div
            className="infra-img rounded-[24px] overflow-hidden h-[320px] md:h-[420px] order-2 md:order-1"
            style={{ opacity: 0 }}
          >
            <img
              src="https://www.starpressworks.com/images/m3.jpg"
              alt="Star Press Works machinery and equipment"
              className="w-full h-[120%] object-cover object-center"
            />
          </div>

          {/* Right: Text */}
          <div
            className="infra-text order-1 md:order-2"
            style={{ opacity: 0 }}
          >
            <h2 className="font-serif text-[#111111] text-2xl sm:text-3xl md:text-[38px] leading-[1.2] mb-8">
              Infrastructure & Technology
            </h2>

            {/* Infrastructure */}
            <div className="mb-8">
              <h3 className="text-[#1E3A5F] font-semibold text-base mb-3">
                World-Class Machines
              </h3>
              <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8]">
                We have excellent semi-automatic machines that ensure precision
                cutting, stamping, and forming. Our manufacturing facility is
                equipped with state-of-the-art machinery for consistent quality
                output across all product lines.
              </p>
            </div>

            {/* Technology */}
            <div className="mb-8">
              <h3 className="text-[#1E3A5F] font-semibold text-base mb-3">
                Quality Management
              </h3>
              <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8]">
                Our company has provided all inspection systems to ensure that
                all products meet customer specifications while maintaining
                detailed records. We made the decision to eliminate asbestos
                materials in 2005, fully implementing it by 2008.
              </p>
            </div>

            <Link
              href="/machines"
              className="group inline-flex items-center gap-2 bg-[#1E3A5F] hover:bg-[#152d4a] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(30,58,95,0.25)]"
            >
              View Machines
              <ArrowRight
                size={15}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
