"use client";

import { useState, useEffect } from "react";
import Preloader from "@/components/sections/Preloader";
import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Strategies from "@/components/sections/Strategies";
import Performance from "@/components/sections/Performance";
import Latency from "@/components/sections/Latency";
import Contact from "@/components/sections/Contact";
import CustomCursor from "@/components/CustomCursor";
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
      <CustomCursor />
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <Nav />
          <Hero />
          <Stats />
          <Strategies />
          <Performance />
          <Latency />
          <Contact />
        </>
      )}
    </>
  );
}
