"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Stats() {
  const sectionRef = useRef(null);
  
  // State values for counting
  const [trades, setTrades] = useState(0);
  const [venues, setVenues] = useState(0);
  const [latency, setLatency] = useState(0);
  const [notional, setNotional] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const statsObj = { trades: 0, venues: 0, latency: 0, notional: 0 };

    const anim = gsap.to(statsObj, {
      trades: 2.3,
      venues: 47,
      latency: 23.4,
      notional: 4.2,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 90%",
      },
      onUpdate: () => {
        setTrades(statsObj.trades);
        setVenues(Math.floor(statsObj.venues));
        setLatency(statsObj.latency);
        setNotional(statsObj.notional);
      },
      onComplete: () => {
        setIsCompleted(true);
      },
    });

    return () => {
      if (anim.scrollTrigger) anim.scrollTrigger.kill();
    };
  }, []);

  // Latency fluctuation after completion
  useEffect(() => {
    if (!isCompleted) return;

    const interval = setInterval(() => {
      setLatency(+(23.4 + (Math.random() * 0.4 - 0.2)).toFixed(1));
    }, 1000);

    return () => clearInterval(interval);
  }, [isCompleted]);

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#1A1A2E] bg-[#0F0F1A]/30 backdrop-blur-[2px] w-full py-12 px-6 md:px-12 select-none relative z-10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-[#1A1A2E]">
        {/* Stat 1 */}
        <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start lg:pl-6 pt-6 lg:pt-0">
          <span className="font-mono text-2xl md:text-[2.2rem] font-bold text-[#E8ECF4] leading-none mb-2">
            {trades.toFixed(1)}M
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#5C6478] uppercase">
            TRADES/DAY
          </span>
        </div>

        {/* Stat 2 */}
        <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start lg:pl-8 pt-6 lg:pt-0">
          <span className="font-mono text-2xl md:text-[2.2rem] font-bold text-[#E8ECF4] leading-none mb-2">
            {venues}
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#5C6478] uppercase">
            VENUES
          </span>
        </div>

        {/* Stat 3 */}
        <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start lg:pl-8 pt-6 lg:pt-0">
          <span className="font-mono text-2xl md:text-[2.2rem] font-bold text-[#F59E0B] leading-none mb-2">
            {latency.toFixed(1)}μs
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#5C6478] uppercase">
            MEDIAN LATENCY
          </span>
        </div>

        {/* Stat 4 */}
        <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start lg:pl-8 pt-6 lg:pt-0">
          <span className="font-mono text-2xl md:text-[2.2rem] font-bold text-[#E8ECF4] leading-none mb-2">
            ${notional.toFixed(1)}B
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#5C6478] uppercase">
            DAILY NOTIONAL
          </span>
        </div>
      </div>
    </section>
  );
}
