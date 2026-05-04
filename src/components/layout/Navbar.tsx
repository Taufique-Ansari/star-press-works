"use client"; // Rebuild trigger: 1714827415
import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { gsap } from "gsap";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Products",
    href: "#",
    children: [
      { label: "Foam Packing Gaskets", href: "/products/foam-gaskets" },
      { label: "Engine Gaskets", href: "/products/engine-gaskets" },
      { label: "Press Parts", href: "/products/press-parts" },
      { label: "Rubber Gaskets", href: "/products/rubber-gaskets" },
    ],
  },
  { label: "Machines", href: "/machines" },
  { label: "Why Us", href: "/why-us" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Entrance animation
  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power3.out" }
    );
  }, []);

  // Open / Close mobile menu with GSAP
  const openMenu = useCallback(() => {
    setMobileOpen(true);
    // Prevent body scroll
    document.body.style.overflow = "hidden";

    // Build timeline after DOM updates
    requestAnimationFrame(() => {
      if (!overlayRef.current || !menuItemsRef.current) return;

      const tl = gsap.timeline();
      tlRef.current = tl;

      // Overlay slides in from top
      tl.fromTo(
        overlayRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
      );

      // Menu items stagger in
      const items = menuItemsRef.current.querySelectorAll(".mobile-menu-item");
      tl.fromTo(
        items,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.08,
        },
        "-=0.2"
      );

      // Bottom section
      tl.fromTo(
        ".mobile-menu-bottom",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" },
        "-=0.3"
      );
    });
  }, []);

  const closeMenu = useCallback(() => {
    if (!overlayRef.current) {
      setMobileOpen(false);
      document.body.style.overflow = "";
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setMobileOpen(false);
        document.body.style.overflow = "";
      },
    });

    tl.to(overlayRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.3,
      ease: "power2.in",
    });
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`
          fixed top-1 left-0 right-0 z-50
          flex items-center justify-center
          px-3 md:px-10 transition-all duration-500
          max-w-[100vw] overflow-visible
          ${scrolled ? "" : "bg-transparent h-[80px]"}
        `}
        style={{ opacity: 0 }}
      >
        {/* Center: Nav links as capsule pills — desktop only */}
        <div
          className={`hidden md:flex items-center gap-2 rounded-full px-1.5 py-1.5 transition-all duration-300 ${
            scrolled
              ? "bg-white/10 backdrop-blur-md"
              : "bg-white/10 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 mx-2">
            <div className="flex items-center gap-2 transition-all duration-300">
              <img
                src="https://www.starpressworks.com/images/logo1.png"
                alt="Star Press Works"
                className="h-12 w-auto transition-all duration-300"
              />
            </div>
          </Link>
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  className={`
                    flex items-center gap-1 text-[13px] font-medium px-4 py-2 rounded-full transition-all duration-200 cursor-pointer
                    ${
                      scrolled
                        ? "text-[#111111] hover:text-[#111111] hover:bg-white"
                        : "text-black hover:text-white hover:bg-white/15"
                    }
                  `}
                >
                  {link.label}
                  <ChevronDown size={12} className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 bg-white/95 backdrop-blur-lg rounded-xl shadow-xl border border-[#E5E5E5] py-2 min-w-[220px] z-50">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-[#333333] hover:bg-[#1E3A5F]/5 hover:text-[#1E3A5F] transition-colors duration-150"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={`
                  text-[13px] font-medium px-4 py-2 rounded-full transition-all duration-200 cursor-pointer
                  ${
                    scrolled
                      ? "text-[#111111] hover:text-[#111111] hover:bg-white"
                      : "text-black hover:text-white hover:bg-white/15"
                  }
                `}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Mobile: Logo + Hamburger */}
        <div className="md:hidden flex items-center justify-between w-full bg-white/10 backdrop-blur-sm rounded-full p-2">
          <Link href="/" className="flex items-center">
            <img
              src="https://www.starpressworks.com/images/logo1.png"
              alt="Star Press Works"
              className={`h-10 w-auto transition-all duration-300`}
            />
          </Link>
          <button
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
              scrolled
                ? "bg-white/10 backdrop-blur-sm"
                : "bg-white/10 backdrop-blur-sm"
            }`}
            onClick={mobileOpen ? closeMenu : openMenu}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X
                size={20}
                className={scrolled ? "text-[#111111]" : "text-white"}
              />
            ) : (
              <Menu
                size={20}
                className={scrolled ? "text-[#111111]" : "text-white"}
              />
            )}
          </button>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════
          FULL-SCREEN GLASSY MOBILE MENU
          ═══════════════════════════════════════════════ */}
      {mobileOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[60] md:hidden"
          style={{ opacity: 0 }}
        >
          {/* Glassy background — same treatment as footer */}
          <div
            className="absolute inset-0 backdrop-blur-xl"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.75) 40%, rgba(0,0,0,0.85) 100%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col h-full px-6 pt-6 pb-8">
            {/* Top bar: Logo + Close */}
            <div className="flex items-center justify-between mb-12">
              <Link
                href="/"
                className="flex items-center"
                onClick={closeMenu}
              >
                <img
                  src="https://www.starpressworks.com/images/logo1.png"
                  alt="Star Press Works"
                  className="h-10 w-auto"
                />
              </Link>
              <button
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Nav links — large, staggered */}
            <div ref={menuItemsRef} className="flex-1 flex flex-col justify-center gap-1">
              {navLinks.map((link, i) => (
                <div key={link.label}>
                  <Link
                    href={link.children ? link.children[0].href : link.href}
                    className="mobile-menu-item group flex items-center justify-between py-4 border-b border-white/8"
                    onClick={() => {
                      closeMenu();
                    }}
                    style={{ opacity: 0 }}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-white/30 text-xs font-mono">
                        0{i + 1}
                      </span>
                      <span className="text-white text-2xl sm:text-3xl font-serif group-hover:text-[#E8590C] transition-colors duration-200">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-white/30 group-hover:text-[#E8590C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                    />
                  </Link>
                  {/* Show sub-links for Products */}
                  {link.children && (
                    <div className="pl-12 pb-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="mobile-menu-item block py-2 text-white/50 text-sm hover:text-[#E8590C] transition-colors"
                          onClick={closeMenu}
                          style={{ opacity: 0 }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom section: contact + CTA */}
            <div className="mobile-menu-bottom pt-6 border-t border-white/10" style={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-1">
                    Contact
                  </p>
                  <a
                    href="mailto:starpressworks@gmail.com"
                    className="text-white/70 text-sm hover:text-white transition-colors"
                  >
                    starpressworks@gmail.com
                  </a>
                </div>
                <a
                  href="tel:+919766273669"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  +91 9766273669
                </a>
              </div>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full bg-[#E8590C] hover:bg-[#C74B0A] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-colors duration-200"
                onClick={closeMenu}
              >
                Get a Quote <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
