"use client";

import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";

export default function Preloader({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const containerRef = useRef(null);
  const barRef = useRef(null);
  const letterRefs = useRef([]);

  useEffect(() => {
    // Prevent body scroll during preloader
    document.body.classList.add("no-scroll");

    const tl = gsap.timeline({
      onComplete: () => {
        // Remove no-scroll from body
        document.body.classList.remove("no-scroll");
        if (onComplete) onComplete();
      },
    });

    // 1. Animate percentage counter from 0 to 100
    const counterObj = { val: 0 };
    gsap.to(counterObj, {
      val: 100,
      duration: 1.5,
      ease: "power2.out",
      onUpdate: () => {
        setPercent(Math.floor(counterObj.val));
      },
    });

    // 2. Animate 1px loading bar filling left to right
    gsap.fromTo(
      barRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.5, ease: "power2.out", transformOrigin: "left center" }
    );

    // 3. SVG Letter drawing stroke-by-stroke
    letterRefs.current.forEach((path, i) => {
      if (!path) return;
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;

      tl.to(
        path,
        {
          strokeDashoffset: 0,
          duration: 0.25,
          ease: "power1.inOut",
        },
        i * 0.18 // stagger the drawing slightly
      );
    });

    // 4. Logo flash once at full opacity when loading completes
    tl.to(letterRefs.current, {
      opacity: 0.3,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power1.inOut",
    });

    // 5. Fade out entire preloader
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.inOut",
    });

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [onComplete]);

  // Helper to add path reference
  const addToLetterRefs = (el) => {
    if (el && !letterRefs.current.includes(el)) {
      letterRefs.current.push(el);
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-[#040406] z-[9999] flex flex-col items-center justify-center select-none"
    >
      <div className="w-[360px] flex flex-col items-center">
        {/* APEX SVG Logo */}
        <svg
          viewBox="0 0 360 100"
          className="w-full h-[80px] mb-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* A */}
          <path ref={addToLetterRefs} d="M 20 85 L 50 15 L 80 85" className="text-white" />
          <path ref={addToLetterRefs} d="M 35 60 L 65 60" className="text-white" />

          {/* P */}
          <path ref={addToLetterRefs} d="M 120 85 L 120 15" className="text-white" />
          <path ref={addToLetterRefs} d="M 120 15 C 160 15 160 50 120 50" className="text-white" />

          {/* E */}
          <path ref={addToLetterRefs} d="M 200 85 L 200 15 L 245 15" className="text-white" />
          <path ref={addToLetterRefs} d="M 200 50 L 235 50" className="text-white" />
          <path ref={addToLetterRefs} d="M 200 85 L 245 85" className="text-white" />

          {/* X */}
          <path ref={addToLetterRefs} d="M 285 15 L 335 85" className="text-white" />
          <path ref={addToLetterRefs} d="M 335 15 L 285 85" className="text-white" />
        </svg>

        {/* Loading Bar & Percentage */}
        <div className="w-full flex items-center justify-between gap-4 mt-2">
          <div className="h-[1px] flex-1 bg-[#1A1A2E] overflow-hidden relative">
            <div
              ref={barRef}
              className="absolute inset-y-0 left-0 right-0 bg-[#00D4FF]"
              style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
            />
          </div>
          <div className="font-mono text-[10px] text-[#5C6478] tracking-widest min-w-[32px] text-right">
            {percent.toString().padStart(3, "0")}%
          </div>
        </div>
      </div>
    </div>
  );
}
