"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STAGES = [
  { name: "SIGNAL DETECTED", time: "0μs", x: 50 },
  { name: "RISK PRE-CHECK", time: "1.2μs", x: 190 },
  { name: "ORDER BUILT", time: "3.4μs", x: 330 },
  { name: "NETWORK TX", time: "8.1μs", x: 470 },
  { name: "VENUE RECEIVED", time: "18.7μs", x: 610 },
  { name: "FILL CONFIRMED", time: "23.4μs", x: 750 },
];

export default function Latency() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const pulseRef = useRef(null);
  const nodeRefs = useRef([]);
  const textRefs = useRef([]);
  const tlRef = useRef(null);

  const [replayCount, setReplayCount] = useState(0);
  const [buttonText, setButtonText] = useState("▶ REPLAY");

  const startAnimation = () => {
    if (tlRef.current) tlRef.current.kill();

    const path = pathRef.current;
    const pulse = pulseRef.current;
    const nodes = nodeRefs.current.filter(Boolean);
    const texts = textRefs.current.filter(Boolean);

    if (!path || !pulse || nodes.length === 0) return;

    const tl = gsap.timeline();
    tlRef.current = tl;

    // Reset initial states
    gsap.set(path, { strokeDashoffset: 700 });
    gsap.set(pulse, { opacity: 0, cx: 50 });
    gsap.set(nodes, { scale: 0, transformOrigin: "center" });
    gsap.set(texts, { opacity: 0, y: 15 });

    // 1. Draw horizontal timeline path
    tl.to(path, {
      strokeDashoffset: 0,
      duration: 1.8,
      ease: "power1.inOut",
    });

    // 2. Pop in nodes and texts as path advances
    STAGES.forEach((stage, i) => {
      const delay = (i / (STAGES.length - 1)) * 1.8;
      
      if (nodes[i]) {
        tl.to(nodes[i], {
          scale: 1,
          duration: 0.25,
          ease: "back.out(1.7)",
        }, delay);
      }

      if (texts[i]) {
        tl.to(texts[i], {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: "power2.out",
        }, delay + 0.1);
      }
    });

    // 3. Start looping pulse dot after path is drawn
    tl.add(() => {
      gsap.fromTo(
        pulse,
        { cx: 50, opacity: 0.8 },
        {
          cx: 750,
          opacity: 0.8,
          duration: 2.0,
          repeat: -1,
          ease: "sine.inOut",
        }
      );
    });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    // Initialize line path properties
    const length = 700; // 750 - 50
    if (pathRef.current) {
      pathRef.current.style.strokeDasharray = length;
      pathRef.current.style.strokeDashoffset = length;
    }

    // Scroll trigger to play animation once on enter
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      onEnter: () => startAnimation(),
    });

    return () => {
      if (tlRef.current) tlRef.current.kill();
    };
  }, []);

  const handleReplay = () => {
    if (replayCount >= 5) return;

    const newCount = replayCount + 1;
    setReplayCount(newCount);

    if (newCount >= 5) {
      setButtonText("STOP THAT");
    }

    // Reverse fast, then play again
    if (tlRef.current) {
      gsap.to([pathRef.current, pulseRef.current, nodeRefs.current, textRefs.current], {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          gsap.set([pathRef.current, pulseRef.current, nodeRefs.current, textRefs.current], { opacity: 1 });
          startAnimation();
        }
      });
    }
  };

  return (
    <section
      id="latency"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 bg-transparent border-y border-[#1A1A2E] relative z-10 w-full select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="font-mono text-[10px] tracking-[0.25em] text-[#00D4FF] mb-4 uppercase">
            04 — LATENCY ANATOMY
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#F0F4FF] tracking-tight">
            Order Execution Timeline
          </h2>
          <p className="font-mono text-xs text-[#5C6478] mt-2 max-w-xl">
            Tracing the path of a single trade from signal detection to fill confirmation.
          </p>
        </div>

        {/* Timeline Visualizer Panel */}
        <div className="border border-[#1A1A2E] bg-[#08080E] p-8 md:p-12 flex flex-col items-center">
          <div className="w-full overflow-x-auto overflow-y-hidden pb-6">
            <svg
              viewBox="0 0 800 160"
              className="w-[800px] h-[160px] overflow-visible mx-auto"
            >
              {/* Ground Path */}
              <line
                x1="50"
                y1="80"
                x2="750"
                y2="80"
                stroke="#1A1A2E"
                strokeWidth="2"
              />

              {/* Animated Path */}
              <path
                ref={pathRef}
                d="M 50 80 L 750 80"
                fill="none"
                stroke="#00D4FF"
                strokeWidth="2"
              />

              {/* Looping Light Pulse */}
              <circle
                ref={pulseRef}
                cx="50"
                cy="80"
                r="4.5"
                fill="#00D4FF"
                className="filter drop-shadow-[0_0_4px_#00D4FF]"
                style={{ opacity: 0 }}
              />

              {/* Nodes and Labels */}
              {STAGES.map((stage, i) => (
                <g key={stage.name}>
                  {/* Outer glow ring on hover */}
                  <circle
                    cx={stage.x}
                    cy="80"
                    r="10"
                    fill="transparent"
                    className="hover:stroke-[#00D4FF]/20 cursor-help transition-all duration-300"
                    strokeWidth="4"
                  />
                  {/* Active Node */}
                  <circle
                    ref={(el) => (nodeRefs.current[i] = el)}
                    cx={stage.x}
                    cy="80"
                    r="5"
                    fill="#08080E"
                    stroke="#00D4FF"
                    strokeWidth="2"
                    style={{ transform: "scale(0)" }}
                  />
                  {/* Text labels */}
                  <g
                    ref={(el) => (textRefs.current[i] = el)}
                    style={{ opacity: 0 }}
                  >
                    {/* Stage Title */}
                    <text
                      x={stage.x}
                      y="115"
                      fill="#8892A4"
                      className="font-mono text-[8px] font-medium tracking-wider"
                      textAnchor="middle"
                    >
                      {stage.name}
                    </text>
                    {/* Stage Time */}
                    <text
                      x={stage.x}
                      y="132"
                      fill="#00D4FF"
                      className="font-mono text-[10px] font-bold"
                      textAnchor="middle"
                    >
                      {stage.time}
                    </text>
                  </g>
                </g>
              ))}
            </svg>
          </div>

          {/* Replay controller */}
          <div className="mt-8">
            <button
              onClick={handleReplay}
              disabled={replayCount >= 5}
              className={`font-mono text-[10px] tracking-[0.2em] font-bold px-6 py-2 transition-all duration-300 ${
                replayCount >= 5
                  ? "text-[#5C6478] border border-[#1A1A2E] cursor-not-allowed"
                  : "text-[#00D4FF] hover:text-[#F0F4FF] border border-[#00D4FF]/30 hover:border-[#00D4FF] hover:bg-[#00D4FF]/5"
              }`}
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
