"use client";

import { useState, useEffect } from "react";
import { gsap } from "gsap";
import Preloader from "@/components/sections/Preloader";
import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Dashboard from "@/components/sections/Dashboard";
import Strategies from "@/components/sections/Strategies";
import Performance from "@/components/sections/Performance";
import Latency from "@/components/sections/Latency";
import Contact from "@/components/sections/Contact";
import CustomCursor from "@/components/CustomCursor";
import GlobalBackground from "@/components/GlobalBackground";
import useScrollReveal from "@/hooks/useScrollReveal";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Initialize scroll reveals
  useScrollReveal();

  // Lenis smooth scroll removed — it was intercepting wheel events and causing input lag

  return (
    <>
      <GlobalBackground />
      <CustomCursor />
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <Nav />
          <Hero />
          <Stats />
          <Dashboard />
          <Strategies />
          <Performance />
          <Latency />
          <Contact />
        </>
      )}
    </>
  );
}
