"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as d3 from "d3";

const PL_DATA = [
  { date: new Date(2026, 0, 1), value: 0 },
  { date: new Date(2026, 1, 1), value: 5.4 },
  { date: new Date(2026, 2, 1), value: 9.8 },
  { date: new Date(2026, 3, 1), value: 14.2 },
  { date: new Date(2026, 4, 1), value: 19.5 },
  { date: new Date(2026, 5, 1), value: 22.1 },
  { date: new Date(2026, 6, 1), value: 26.8 },
  { date: new Date(2026, 7, 1), value: 31.4 },
  { date: new Date(2026, 8, 1), value: 36.2 },
  { date: new Date(2026, 9, 1), value: 40.5 },
  { date: new Date(2026, 10, 1), value: 43.8 },
  { date: new Date(2026, 11, 1), value: 47.3 },
];

const METRICS = [
  { name: "Annual Return", val: 47.3, suffix: "%", label: "NET OF ALL FEES" },
  { name: "Sharpe Ratio", val: 4.21, suffix: "", label: "DAILY RISK-ADJUSTED" },
  { name: "Max Drawdown", val: -1.8, suffix: "%", label: "PEAK TO TROUGH" },
  { name: "Win Rate", val: 68.4, suffix: "%", label: "INTRA-DAY TRADING" },
  { name: "Profit Factor", val: 2.3, suffix: "", label: "GROSS GAIN/LOSS RATIO" },
  { name: "Avg Hold", val: 0.4, suffix: "s", label: "MEDIAN TRADE DURATION" },
];

export default function Performance() {
  const sectionRef = useRef(null);
  const clipRectRef = useRef(null);
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, content: "" });
  const [metricVals, setMetricVals] = useState(METRICS.map(() => 0));

  // Chart dimensions
  const width = 640;
  const height = 300;
  const marginTop = 20;
  const marginRight = 20;
  const marginBottom = 40;
  const marginLeft = 40;

  // D3 Scales
  const x = d3.scaleTime()
    .domain([new Date(2026, 0, 1), new Date(2026, 11, 1)])
    .range([marginLeft, width - marginRight]);

  const y = d3.scaleLinear()
    .domain([0, 50])
    .range([height - marginBottom, marginTop]);

  // Generators
  const lineGenerator = d3.line()
    .x(d => x(d.date))
    .y(d => y(d.value))
    .curve(d3.curveMonotoneX);

  const areaGenerator = d3.area()
    .x(d => x(d.date))
    .y0(height - marginBottom)
    .y1(d => y(d.value))
    .curve(d3.curveMonotoneX);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    // 1. Chart reveal clip-path animation
    const chartAnim = gsap.to(clipRectRef.current, {
      width: width - marginLeft - marginRight,
      duration: 1.5,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });

    // 2. Metrics CountUp animation
    const metricsObj = METRICS.map(() => ({ val: 0 }));
    const countAnim = gsap.to(metricsObj, {
      val: (i) => METRICS[i].val,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
      onUpdate: () => {
        setMetricVals(metricsObj.map((obj) => obj.val));
      },
    });

    return () => {
      if (chartAnim.scrollTrigger) chartAnim.scrollTrigger.kill();
      if (countAnim.scrollTrigger) countAnim.scrollTrigger.kill();
    };
  }, []);

  const handleMouseMove = (e) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    // Translate client coordinates to SVG coordinates
    const clientX = e.clientX - rect.left;
    const svgX = (clientX / rect.width) * width;

    // Find closest date in data
    const date = x.invert(svgX);
    const bisect = d3.bisector(d => d.date).left;
    const index = bisect(PL_DATA, date, 1);
    const d0 = PL_DATA[index - 1];
    const d1 = PL_DATA[index];
    if (!d0 || !d1) return;
    const d = date - d0.date > d1.date - date ? d1 : d0;

    // Format date name
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthStr = months[d.date.getMonth()];

    setTooltip({
      visible: true,
      x: e.clientX - rect.left + 15,
      y: e.clientY - rect.top - 40,
      content: `${monthStr} 2026: +${d.value.toFixed(1)}%`,
    });
  };

  return (
    <section
      id="performance"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 bg-transparent relative z-10 w-full select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="font-mono text-[10px] tracking-[0.25em] text-[#00D4FF] mb-4 uppercase">
            03 — FIRM TRACK RECORD
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#F0F4FF] tracking-tight">
            Performance Metrics & P&L Curve
          </h2>
          <p className="font-mono text-xs text-[#5C6478] mt-2 max-w-xl">
            Simulated performance statistics demonstrating historical return profile and stability.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel: D3 chart */}
          <div className="lg:col-span-7 border border-[#1A1A2E] bg-[#08080E] p-6 relative">
            <div className="font-mono text-[10px] text-[#5C6478] tracking-widest uppercase mb-6 flex justify-between">
              <span>CUMULATIVE P&L (2026)</span>
              <span className="text-[#00D4FF]">+47.3% YTD</span>
            </div>

            <div className="relative w-full aspect-[2/1] min-h-[220px]">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-full overflow-visible cursor-crosshair"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setTooltip((prev) => ({ ...prev, visible: false }))}
              >
                <defs>
                  {/* Linear gradient for area fill */}
                  <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
                  </linearGradient>

                  {/* Mask for line draw reveal */}
                  <clipPath id="reveal-mask">
                    <rect
                      ref={clipRectRef}
                      x={marginLeft}
                      y="0"
                      width="0"
                      height={height}
                    />
                  </clipPath>
                </defs>

                {/* Grid Axes lines */}
                <line
                  x1={marginLeft}
                  y1={height - marginBottom}
                  x2={width - marginRight}
                  y2={height - marginBottom}
                  stroke="#1A1A2E"
                  strokeWidth="1"
                />
                <line
                  x1={marginLeft}
                  y1={marginTop}
                  x2={marginLeft}
                  y2={height - marginBottom}
                  stroke="#1A1A2E"
                  strokeWidth="1"
                />

                {/* Y-Axis tick labels */}
                {[0, 10, 20, 30, 40, 50].map((val) => (
                  <g key={val}>
                    <text
                      x={marginLeft - 8}
                      y={y(val) + 4}
                      fill="#5C6478"
                      className="font-mono text-[9px] text-right"
                      textAnchor="end"
                    >
                      {val}%
                    </text>
                    <line
                      x1={marginLeft}
                      y1={y(val)}
                      x2={marginLeft + 4}
                      y2={y(val)}
                      stroke="#1A1A2E"
                      strokeWidth="1"
                    />
                  </g>
                ))}

                {/* X-Axis labels (Months) */}
                {PL_DATA.map((d, i) => {
                  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
                  return (
                    <text
                      key={i}
                      x={x(d.date)}
                      y={height - marginBottom + 18}
                      fill="#5C6478"
                      className="font-mono text-[9px]"
                      textAnchor="middle"
                    >
                      {months[d.date.getMonth()]}
                    </text>
                  );
                })}

                {/* Area under the line */}
                <path
                  d={areaGenerator(PL_DATA)}
                  fill="url(#area-grad)"
                  clipPath="url(#reveal-mask)"
                />

                {/* Main line path */}
                <path
                  d={lineGenerator(PL_DATA)}
                  fill="none"
                  stroke="#00D4FF"
                  strokeWidth="2"
                  clipPath="url(#reveal-mask)"
                />
              </svg>

              {/* Tooltip Overlay */}
              {tooltip.visible && (
                <div
                  className="absolute bg-[#0F0F1A] border border-[#00D4FF] py-1.5 px-3 font-mono text-[10px] text-[#E8ECF4] pointer-events-none z-20 shadow-xl"
                  style={{
                    left: `${tooltip.x}px`,
                    top: `${tooltip.y}px`,
                  }}
                >
                  {tooltip.content}
                </div>
              )}
            </div>

            <div className="mt-4 text-[9px] text-[#5C6478] font-mono tracking-wider text-center uppercase">
              SIMULATED DATA — ILLUSTRATIVE ONLY
            </div>
          </div>

          {/* Right panel: Metrics table */}
          <div className="lg:col-span-5 border border-[#1A1A2E] bg-[#08080E] p-6">
            <div className="font-mono text-[10px] text-[#5C6478] tracking-widest uppercase mb-6">
              PERFORMANCE METRICS
            </div>
            
            <div className="divide-y divide-[#1A1A2E]">
              {METRICS.map((metric, i) => (
                <div key={metric.name} className="py-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-display font-medium text-xs text-[#E8ECF4] block">
                      {metric.name}
                    </span>
                    <span className="font-mono text-[8px] tracking-wider text-[#5C6478] uppercase mt-0.5 block">
                      {metric.label}
                    </span>
                  </div>
                  <span className="font-mono text-lg font-bold text-[#F0F4FF]">
                    {metricVals[i] ? (METRICS[i].val < 0 ? "-" : "+") : ""}
                    {Math.abs(metricVals[i]).toFixed(METRICS[i].val % 1 === 0 ? 0 : 2)}
                    {metric.suffix}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
        </div>

        {/* Global Footer Disclaimer */}
        <p className="mt-12 text-[10px] text-[#5C6478] font-mono leading-relaxed max-w-4xl text-center mx-auto border-t border-[#1A1A2E] pt-6">
          Past performance is not indicative of future results. All figures are simulated for illustrative purposes only.
        </p>
      </div>
    </section>
  );
}
