"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ─── Entrance timeline ───
      const tl = gsap.timeline({ delay: 0.5 });

      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 80, clipPath: "inset(100% 0 0 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
          ease: "power4.out",
        }
      )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.7"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          floatingCardRef.current,
          { opacity: 0, x: 60, rotateY: 15 },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 1.0,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .fromTo(
          bottomBarRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out"},
          "-=0.5"
        );

      // ─── PIN + IMAGE SCALE-DOWN on scroll ───
      const pinDistance = window.innerHeight * 0.6;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${pinDistance}`,
        pin: true,
        pinSpacing: true,
        scrub: true,
      });

      // Image wrapper: scale down + add borderRadius
      gsap.fromTo(
        videoWrapperRef.current,
        {
          scale: 1,
          borderRadius: "0px",
        },
        {
          scale: 0.82,
          borderRadius: "28px",
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "-1px",
            end: `+=${pinDistance}`,
            scrub: 0.5,
          },
        }
      );

      // Fade out hero text content as the image scales down
      gsap.to(".hero-content", {
        opacity: 0,
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "-1px",
          end: `+=${pinDistance * 0.6}`,
          scrub: 0.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* ── IMAGE WRAPPER — this div gets the scale + borderRadius animation ── */}
      <div
        ref={videoWrapperRef}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
        style={{ transformOrigin: "center center" }}
      >
        {/* Hero Image */}
        <img
          src="/images/hero_img.jpeg"
          alt="Star Press Works — Industrial Manufacturing"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.7) 100%)",
            opacity: 0.7,
          }}
        />
      </div>

      {/* ── MAIN CONTENT — bottom-left aligned ── */}
      <div className="hero-content relative z-20 flex-1 h-[calc(100vh-100px)] flex flex-col justify-end px-6 md:px-10 lg:px-16 pb-10 pt-24">
        <div className="max-w-[1280px] mx-auto w-full flex flex-col md:flex-row items-end justify-between gap-8">
          {/* Left: Text content */}
          <div className="max-w-2xl">
            <h1
              ref={headingRef}
              className="font-serif text-white text-[32px] sm:text-[44px] md:text-[56px] lg:text-[72px] leading-[1.05] mb-5 tracking-[-0.02em]"
              style={{ opacity: 0 }}
            >
              Precision Engineered
              <br />
              Gaskets & Press Parts{" "}
              <em className="text-[#E8590C]">Since 1991.</em>
            </h1>

            <p
              ref={subRef}
              className="text-white/65 text-sm md:text-base font-light max-w-md mb-8 leading-relaxed"
              style={{ opacity: 0 }}
            >
              Star Press Works is a leading manufacturer of Metallic, Rubber & Non-Asbestos Gaskets for Automobile and Industrial applications.
            </p>

            {/* CTA buttons row */}
            <div
              ref={ctaRef}
              className="flex flex-wrap items-center gap-4"
              style={{ opacity: 0 }}
            >
              <Link
                href="/products/foam-gaskets"
                className="group inline-flex items-center gap-2.5 bg-[#E8590C] hover:bg-[#C74B0A] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 hover:shadow-[0_0_20px_rgba(232,89,12,0.3)]"
              >
                Explore Products
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 border border-white/20"
              >
                Get a Quote
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </div>
          </div>

          {/* Right: Floating trust card */}
          <div
            ref={floatingCardRef}
            className="hidden md:block"
            style={{ opacity: 0 }}
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-[20px] p-4 w-[240px] shadow-2xl">
              {/* Product images row */}
              <div className="flex gap-2 mb-3">
                <div className="w-[70px] h-[70px] rounded-[12px] overflow-hidden">
                  <img
                    src="https://www.starpressworks.com/images/g1.jpg"
                    alt="Foam gaskets"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[70px] h-[70px] rounded-[12px] overflow-hidden">
                  <img
                    src="https://www.starpressworks.com/images/h1.jpg"
                    alt="Engine gaskets"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[70px] h-[70px] rounded-[12px] overflow-hidden">
                  <img
                    src="https://www.starpressworks.com/images/FLANGE-GASKET.jpg"
                    alt="Press parts"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={13}
                    className="text-[#E8590C] fill-[#E8590C]"
                  />
                ))}
                <span className="text-white/60 text-xs ml-1">5.0</span>
              </div>

              {/* Trust text */}
              <p className="text-white text-sm font-semibold leading-tight">
                Trusted Since 1991
              </p>
              <p className="text-white/50 text-xs">35+ Years of Excellence</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM PARTNER LOGOS BAR ── */}
      <div
        ref={bottomBarRef}
        className="hero-content z-21"
        style={{ opacity: 0 }}
      >
        <div className="hidden sm:grid grid-cols-5 max-w-[420px] ml-4 md:ml-20 mb-10 rounded-[20px] bg-white/10 backdrop-blur-sm px-4 md:px-6 lg:px-8 py-4 items-center gap-6 md:gap-10 overflow-hidden">
          {[
            { name: "Client 1", src: "https://www.starpressworks.com/images/test1.jpg" },
            { name: "Client 2", src: "https://www.starpressworks.com/images/test2.jpg" },
            { name: "Client 3", src: "https://www.starpressworks.com/images/test3.jpg" },
            { name: "Client 4", src: "https://www.starpressworks.com/images/test4.jpg" },
            { name: "Client 5", src: "https://www.starpressworks.com/images/test5.jpg" },
          ].map((logo) => (
            <img
              key={logo.name}
              src={logo.src}
              alt={logo.name}
              className="h-6 md:h-8 w-auto opacity-1000 hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
