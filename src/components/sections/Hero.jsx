"use client";

import { useEffect, useRef, useState } from "react";

// Normal distribution approximation helper
function randomNormal(mean = 1500, stddev = 800) {
  let u = 0, v = 0;
  while(u === 0) u = Math.random(); 
  while(v === 0) v = Math.random();
  const num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  const result = num * stddev + mean;
  return Math.max(100, Math.floor(result));
}

export default function Hero() {
  const [subText, setSubText] = useState("");
  const subTextFull = "Apex Capital executes 2.3M trades daily across 47 venues, at median latency of 23.4μs.";
  
  // Order Book Simulation States
  const [bids, setBids] = useState([
    { id: "b1", price: 18245.75, size: 2500, glow: false },
    { id: "b2", price: 18245.25, size: 940, glow: false },
    { id: "b3", price: 18244.50, size: 1760, glow: false },
  ]);
  const [asks, setAsks] = useState([
    { id: "a1", price: 18247.50, size: 1240, glow: false },
    { id: "a2", price: 18246.75, size: 880, glow: false },
    { id: "a3", price: 18246.25, size: 3105, glow: false },
  ]);
  const [midPrice, setMidPrice] = useState(18246.00);
  const [latency, setLatency] = useState(23.4);
  const [fills, setFills] = useState(2847);

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const delayTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        setSubText((prev) => prev + subTextFull.charAt(index));
        index++;
        if (index >= subTextFull.length) {
          clearInterval(interval);
        }
      }, 25);
      return () => clearInterval(interval);
    }, 500);

    return () => clearTimeout(delayTimeout);
  }, []);

  // Order Book simulation loop
  useEffect(() => {
    const updateOrderBook = () => {
      // Drift mid price by +- 0.25
      const drift = (Math.random() > 0.5 ? 0.25 : -0.25);
      setMidPrice((prev) => {
        const newMid = +(prev + drift).toFixed(2);
        
        // Regenerate sizes and slightly adjust bids/asks prices around mid
        setAsks([
          { id: "a1", price: +(newMid + 1.5).toFixed(2), size: randomNormal(1200, 600), glow: Math.random() > 0.4 },
          { id: "a2", price: +(newMid + 0.75).toFixed(2), size: randomNormal(1000, 500), glow: Math.random() > 0.4 },
          { id: "a3", price: +(newMid + 0.25).toFixed(2), size: randomNormal(2500, 1000), glow: Math.random() > 0.4 },
        ]);

        setBids([
          { id: "b1", price: +(newMid - 0.25).toFixed(2), size: randomNormal(2200, 900), glow: Math.random() > 0.4 },
          { id: "b2", price: +(newMid - 0.75).toFixed(2), size: randomNormal(1100, 400), glow: Math.random() > 0.4 },
          { id: "b3", price: +(newMid - 1.5).toFixed(2), size: randomNormal(1600, 700), glow: Math.random() > 0.4 },
        ]);

        return newMid;
      });

      // Fluctuate stats
      setLatency(+(23.4 + (Math.random() * 0.6 - 0.3)).toFixed(1));
      setFills(Math.floor(2800 + Math.random() * 120));

      // Reset glows after a brief delay
      setTimeout(() => {
        setAsks((prev) => prev.map((item) => ({ ...item, glow: false })));
        setBids((prev) => prev.map((item) => ({ ...item, glow: false })));
      }, 300);

      // Schedule next update at a throttled interval to prevent scroll jank
      timerId = setTimeout(updateOrderBook, 800 + Math.random() * 400);
    };

    let timerId = setTimeout(updateOrderBook, 800);
    return () => clearTimeout(timerId);
  }, []);

  return (
    <section className="relative min-h-[100vh] w-full flex items-center overflow-hidden bg-transparent px-6 md:px-12 pt-[80px]">

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Copy Panel */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="font-mono text-[10px] tracking-[0.25em] text-[#00D4FF] mb-4 uppercase">
            01 — SECURE INFRASTRUCTURE
          </div>
          <h1 className="font-display font-bold text-clamp-hero text-[#F0F4FF] leading-[1.1] mb-6 tracking-tight">
            We trade at the <br className="hidden md:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#F59E0B]">
              speed of light.
            </span>
          </h1>
          <p className="font-mono text-sm text-[#8892A4] min-h-[48px] max-w-xl mb-8 leading-relaxed">
            {subText}
            <span className="animate-pulse text-[#00D4FF]">_</span>
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#strategies"
              className="font-mono text-[10px] tracking-[0.2em] bg-[#00D4FF] text-[#040406] hover:bg-[#00D4FF]/80 px-6 py-3 transition-colors duration-300 font-bold"
            >
              VIEW STRATEGIES
            </a>
            <a
              href="#performance"
              className="font-mono text-[10px] tracking-[0.2em] text-[#00D4FF] hover:underline px-6 py-3 flex items-center"
            >
              OUR TECHNOLOGY &rarr;
            </a>
          </div>
        </div>

        {/* Right Order Book Panel */}
        <div className="lg:col-span-5 w-full max-w-[460px] mx-auto lg:mx-0">
          <div className="border border-[#1A1A2E] bg-[#08080E] p-6 shadow-2xl relative overflow-hidden select-none">
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-[#1A1A2E] mb-4">
              <span className="font-mono text-[10px] tracking-wider text-[#5C6478]">
                LIVE ORDER FLOW
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-ping" />
                <span className="font-mono text-[9px] text-[#10B981] tracking-widest font-bold">
                  CONNECTED
                </span>
              </span>
            </div>

            {/* Asks (Sells) */}
            <div className="flex flex-col gap-1.5 mb-3">
              {asks.map((ask) => (
                <div
                  key={ask.id}
                  className={`grid grid-cols-3 py-1 px-2 font-mono text-xs transition-colors duration-100 ${
                    ask.glow ? "bg-[#EF4444]/10" : ""
                  }`}
                >
                  <span className="text-[#EF4444] font-medium">
                    {ask.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-center text-[#5C6478] text-[10px] self-center">
                    ASK
                  </span>
                  <span className="text-right text-[#EF4444]/80">
                    {ask.size}
                  </span>
                </div>
              ))}
            </div>

            {/* Mid / Spread Bar */}
            <div className="bg-[#0F0F1A] border-y border-[#1A1A2E] py-2 px-2 text-center my-3">
              <span className="font-mono text-[10px] text-[#F59E0B] tracking-wider">
                ━ SPREAD: $0.25 ━ MID: ${midPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })} ━
              </span>
            </div>

            {/* Bids (Buys) */}
            <div className="flex flex-col gap-1.5 mb-4">
              {bids.map((bid) => (
                <div
                  key={bid.id}
                  className={`grid grid-cols-3 py-1 px-2 font-mono text-xs transition-colors duration-100 ${
                    bid.glow ? "bg-[#10B981]/10" : ""
                  }`}
                >
                  <span className="text-[#10B981] font-medium">
                    {bid.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-center text-[#5C6478] text-[10px] self-center">
                    BID
                  </span>
                  <span className="text-right text-[#10B981]/80">
                    {bid.size}
                  </span>
                </div>
              ))}
            </div>

            {/* Live Ticker Metrics */}
            <div className="border-t border-[#1A1A2E] pt-4 mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[9px] text-[#5C6478] font-mono tracking-wider mb-1">
                  LATENCY
                </div>
                <div className="text-xs font-mono font-bold text-[#00D4FF]">
                  {latency}μs
                </div>
              </div>
              <div>
                <div className="text-[9px] text-[#5C6478] font-mono tracking-wider mb-1">
                  FILLS/SEC
                </div>
                <div className="text-xs font-mono font-bold text-[#F59E0B]">
                  {fills}
                </div>
              </div>
              <div>
                <div className="text-[9px] text-[#5C6478] font-mono tracking-wider mb-1">
                  VENUE
                </div>
                <div className="text-xs font-mono font-bold text-[#E8ECF4]">
                  CME · CBOE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center select-none z-10 pointer-events-none">
        <span className="font-mono text-[9px] text-[#5C6478] tracking-[0.3em] uppercase">
          SCROLL<span className="animate-pulse text-[#00D4FF]">_</span>
        </span>
      </div>
    </section>
  );
}
