"use client";

import { useState, useEffect } from "react";
import Preloader from "@/components/sections/Preloader";
import Nav from "@/components/sections/Nav";
import useScrollReveal from "@/hooks/useScrollReveal";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Initialize scroll reveals
  useScrollReveal();

  useEffect(() => {
    // Initialize Lenis smooth scroll
    let lenis;
    import("@studio-freight/lenis").then((LenisModule) => {
      const Lenis = LenisModule.default || LenisModule;
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
    });

    return () => {
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <Nav />
          <main className="min-h-screen bg-[#040406] pt-[120px] px-6 md:px-12 flex flex-col items-center justify-center">
            <h1 className="font-display font-bold text-4xl md:text-6xl text-[#F0F4FF] text-center max-w-4xl tracking-tight leading-tight reveal-element">
              Apex Capital Preloader & Navigation Ready.
            </h1>
            <p className="font-mono text-sm text-[#8892A4] mt-6 text-center max-w-lg tracking-wider reveal-element">
              Initiating Next phase: Hero & Order Book Simulation.
            </p>
          </main>
        </>
      )}
    </>
  );
}
