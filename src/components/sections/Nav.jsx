"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoverStyle, setHoverStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navContainerRef = useRef(null);

  const links = [
    { name: "DASHBOARD", href: "#dashboard" },
    { name: "STRATEGIES", href: "#strategies" },
    { name: "PERFORMANCE", href: "#performance" },
    { name: "LATENCY", href: "#latency" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (e) => {
    const target = e.currentTarget;
    const offsetLeft = target.offsetLeft;
    const width = target.offsetWidth;
    setHoverStyle({
      left: offsetLeft,
      width: width,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setHoverStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#040406]/92 backdrop-blur-md border-b border-[#00D4FF]/20 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Wordmark */}
          <a
            href="#"
            className="font-mono text-xs md:text-sm font-medium tracking-[0.3em] text-[#E8ECF4] hover:text-[#00D4FF] transition-colors"
          >
            APEX · CAPITAL
          </a>

          {/* Desktop Nav Links */}
          <div
            ref={navContainerRef}
            className="hidden md:flex items-center gap-8 relative"
            onMouseLeave={handleMouseLeave}
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-mono text-[10px] tracking-[0.2em] text-[#8892A4] hover:text-[#E8ECF4] py-1 transition-colors relative"
                onMouseEnter={handleMouseEnter}
              >
                {link.name}
              </a>
            ))}

            {/* Sliding Underline */}
            <div
              className="absolute bottom-0 h-[1px] bg-[#00D4FF] transition-all duration-300 ease-out pointer-events-none"
              style={{
                left: `${hoverStyle.left}px`,
                width: `${hoverStyle.width}px`,
                opacity: hoverStyle.opacity,
              }}
            />
          </div>

          {/* Enquire CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="font-mono text-[10px] tracking-[0.2em] border border-[#00D4FF] text-[#00D4FF] hover:bg-[#00D4FF]/10 px-5 py-2 transition-all duration-300"
            >
              ENQUIRE
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#8892A4] hover:text-[#E8ECF4] focus:outline-none"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#040406] flex flex-col justify-center items-center transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-display font-semibold text-3xl text-[#E8ECF4] hover:text-[#00D4FF] tracking-wide transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="font-mono text-xs tracking-[0.2em] border border-[#00D4FF] text-[#00D4FF] hover:bg-[#00D4FF]/10 px-8 py-3 mt-4 transition-all duration-300"
          >
            ENQUIRE
          </a>
        </div>
      </div>
    </>
  );
}
