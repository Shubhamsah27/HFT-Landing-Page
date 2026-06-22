"use client";

import { useEffect, useRef, useState } from "react";

const STRATEGIES_DATA = [
  {
    id: "momentum",
    name: "MOMENTUM CAPTURE",
    desc: "Exploiting micro-trends in order flow momentum and liquidity imbalances.",
    sharpe: "4.2",
    baseRate: 500,
  },
  {
    id: "statistical",
    name: "STATISTICAL ARBITRAGE",
    desc: "High-frequency cointegration modeling across global correlated asset pairs.",
    sharpe: "4.5",
    baseRate: 500,
  },
  {
    id: "market-making",
    name: "MARKET MAKING",
    desc: "Providing high-volume dual-sided liquidity on top-tier global venues.",
    sharpe: "4.8",
    baseRate: 500,
  },
  {
    id: "options-flow",
    name: "OPTIONS FLOW",
    desc: "Predictive volatility-surface tracking and order flow execution sweep.",
    sharpe: "4.1",
    baseRate: 500,
  },
];

function StrategyCard({ strategy }) {
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const pointsRef = useRef(Array.from({ length: 60 }, () => 20));

  // Initialize Vanilla Tilt
  useEffect(() => {
    import("vanilla-tilt").then((module) => {
      const VanillaTilt = module.default;
      if (cardRef.current) {
        VanillaTilt.init(cardRef.current, {
          max: 8,
          speed: 400,
          glare: true,
          "max-glare": 0.05,
        });
      }
    });

    return () => {
      if (cardRef.current && cardRef.current.vanillaTilt) {
        cardRef.current.vanillaTilt.destroy();
      }
    };
  }, []);

  // Sparkline Canvas 2D loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let timerId;

    const drawSparkline = () => {
      const points = pointsRef.current;
      
      // Remove first, generate next with random walk
      points.shift();
      const lastVal = points[points.length - 1];
      // Random walk: drift up/down by up to 2px
      const drift = (Math.random() - 0.5) * 4;
      const newVal = Math.max(5, Math.min(35, lastVal + drift));
      points.push(newVal);

      // Redraw
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      
      const step = canvas.width / (points.length - 1);
      points.forEach((val, i) => {
        const x = i * step;
        const y = val;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });

      // Color based on trend (Signal #00D4FF if current >= start, Red #EF4444 if current < start)
      const startVal = points[0];
      const endVal = points[points.length - 1];
      ctx.strokeStyle = endVal <= startVal ? "#00D4FF" : "#EF4444";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Schedule next tick
      const currentRate = hovered ? 180 : 500;
      timerId = setTimeout(drawSparkline, currentRate);
    };

    drawSparkline();

    return () => clearTimeout(timerId);
  }, [hovered]);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="reveal-stagger-item border border-[#1A1A2E] bg-[#08080E] p-8 transition-all duration-300 relative select-none flex flex-col justify-between min-h-[220px]"
      style={{
        borderLeft: hovered ? "2px solid #00D4FF" : "2px solid #1A1A2E",
        transform: hovered ? "scale(1.02)" : "scale(1)",
      }}
    >
      <div>
        <div className="font-mono text-[9px] text-[#5C6478] tracking-widest mb-1">
          STRATEGY · CORE
        </div>
        <h3 className="font-display font-semibold text-lg text-[#F0F4FF] tracking-tight mb-3">
          {strategy.name}
        </h3>
        <p className="font-mono text-[11px] text-[#8892A4] leading-relaxed mb-6">
          {strategy.desc}
        </p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#1A1A2E]/50">
        {/* Sparkline canvas */}
        <canvas
          ref={canvasRef}
          width="120"
          height="40"
          className="w-[120px] h-[40px]"
        />

        {/* Sharpe Indicator */}
        <div className="text-right">
          <div className="text-[9px] text-[#5C6478] font-mono tracking-wider">
            SHARPE RATIO
          </div>
          <div className="text-sm font-mono font-bold text-[#10B981]">
            {strategy.sharpe}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Strategies() {
  return (
    <section
      id="strategies"
      className="py-24 px-6 md:px-12 bg-[#040406] relative z-10 w-full"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="font-mono text-[10px] tracking-[0.25em] text-[#00D4FF] mb-4 uppercase">
            02 — EXECUTION PARADIGMS
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#F0F4FF] tracking-tight">
            High-Frequency Trading Strategies
          </h2>
          <p className="font-mono text-xs text-[#5C6478] mt-2 max-w-xl">
            Our algorithms operate continuously at microsecond scales across asset classes.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 reveal-stagger-container">
          {STRATEGIES_DATA.map((strategy) => (
            <StrategyCard key={strategy.id} strategy={strategy} />
          ))}
        </div>
      </div>
    </section>
  );
}
