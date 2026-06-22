"use client";

import { useEffect, useRef, useState } from "react";

// Generate initial mock latency dataset for the chart
const generateInitialData = (length = 30) => {
  return Array.from({ length }, (_, i) => ({
    x: i * 20,
    y: 20 + Math.random() * 15,
  }));
};

export default function Dashboard() {
  const [latencyHistory, setLatencyHistory] = useState(generateInitialData());
  const [logs, setLogs] = useState([
    { time: "23:19:21.092", venue: "NASDAQ", type: "SEND", detail: "O 100 QQQ @ 442.50", latency: "1.4μs", state: "neutral" },
    { time: "23:19:21.093", venue: "NASDAQ", type: "FILL", detail: "B 100 QQQ @ 442.50", latency: "1.4μs", state: "buy" },
    { time: "23:19:21.482", venue: "CME", type: "SEND", detail: "O 250 ES @ 5214.25", latency: "2.1μs", state: "neutral" },
    { time: "23:19:21.484", venue: "CME", type: "FILL", detail: "B 250 ES @ 5214.25", latency: "2.1μs", state: "buy" },
  ]);

  // System Stats States
  const [fpgaLoad, setFpgaLoad] = useState(87.2);
  const [bandwidth, setBandwidth] = useState(9.84);
  const [coreTemp, setCoreTemp] = useState(34.2);
  const [queueDepth, setQueueDepth] = useState(0);

  // Live Exchange Link State
  const [exchanges, setExchanges] = useState([
    { code: "CME", name: "Chicago", type: "Direct Fiber", ping: 2.12, status: "ACTIVE" },
    { code: "NASDAQ", name: "Carteret", type: "Direct Microwave", ping: 1.41, status: "ACTIVE" },
    { code: "NYSE", name: "Mahwah", type: "Direct Microwave", ping: 1.83, status: "ACTIVE" },
    { code: "LSE", name: "London", type: "Transatlantic Fiber", ping: 68.45, status: "ACTIVE" },
    { code: "JPX", name: "Tokyo", type: "Transpacific Fiber", ping: 112.52, status: "ACTIVE" },
    { code: "SGX", name: "Singapore", type: "Undersea Cable", ping: 134.29, status: "ACTIVE" },
  ]);

  const logContainerRef = useRef(null);

  // Auto-scroll logs to bottom
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Update Latency Jitter Line Chart
      setLatencyHistory((prev) => {
        const nextY = 20 + Math.random() * 15 + (Math.random() > 0.85 ? 12 : 0); // Occasional spike
        const shifted = prev.slice(1).map((pt, idx) => ({
          x: idx * 20,
          y: pt.y,
        }));
        return [...shifted, { x: (prev.length - 1) * 20, y: nextY }];
      });

      // 2. Add New Trade Log Entry
      const venues = ["NASDAQ", "NYSE", "CME", "LSE", "JPX", "SGX"];
      const symbols = ["ES", "NQ", "SPY", "QQQ", "BTC", "EUR"];
      const randomVenue = venues[Math.floor(Math.random() * venues.length)];
      const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
      const size = Math.floor(50 + Math.random() * 950);
      const isBuy = Math.random() > 0.45;
      const basePrice = randomSymbol === "BTC" ? 64000 : randomSymbol === "ES" ? 5214 : 442;
      const price = (basePrice + Math.random() * 10).toFixed(2);

      const now = new Date();
      const timeStr = `${now.toTimeString().split(" ")[0]}.${String(now.getMilliseconds()).padStart(3, "0")}`;

      const activeLink = exchanges.find((ex) => ex.code === randomVenue);
      const latencyStr = activeLink ? `${activeLink.ping.toFixed(2)}${activeLink.ping < 10 ? "μs" : "ms"}` : "2.1μs";

      const sendEntry = {
        time: timeStr,
        venue: randomVenue,
        type: "SEND",
        detail: `O ${size} ${randomSymbol} @ ${price}`,
        latency: latencyStr,
        state: "neutral",
      };

      const fillEntry = {
        time: timeStr,
        venue: randomVenue,
        type: "FILL",
        detail: `${isBuy ? "B" : "S"} ${size} ${randomSymbol} @ ${price}`,
        latency: latencyStr,
        state: isBuy ? "buy" : "sell",
      };

      setLogs((prev) => {
        const newLogs = [...prev, sendEntry, fillEntry];
        return newLogs.slice(-40); // Keep last 40 logs
      });

      // 3. Fluctuate System Stats
      setFpgaLoad(+(85 + Math.random() * 4).toFixed(1));
      setBandwidth(+(9.5 + Math.random() * 0.7).toFixed(2));
      setCoreTemp(+(34.0 + Math.random() * 0.6).toFixed(1));
      setQueueDepth(Math.random() > 0.9 ? Math.floor(Math.random() * 3) : 0);

      // 4. Update Exchange Latency slightly
      setExchanges((prev) =>
        prev.map((ex) => {
          const drift = Math.random() * 0.06 - 0.03;
          return {
            ...ex,
            ping: Math.max(0.5, ex.ping + drift),
          };
        })
      );
    }, 450);

    return () => clearInterval(interval);
  }, [exchanges]);

  // Construct chart line path string
  const linePath = latencyHistory
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");

  return (
    <section
      id="dashboard"
      className="py-24 px-6 md:px-12 bg-transparent border-t border-[#1A1A2E] relative z-10 w-full select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="font-mono text-[10px] tracking-[0.25em] text-[#00D4FF] mb-4 uppercase">
            02.5 — REAL-TIME MONITORING
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#F0F4FF] tracking-tight">
            Firm Operations Dashboard
          </h2>
          <p className="font-mono text-xs text-[#5C6478] mt-2 max-w-xl">
            Live infrastructure diagnostics, FPGA packet stream channels, and cross-continental latency profiles.
          </p>
        </div>

        {/* Dashboard Grid Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Column 1: Latency Line Chart & Execution Log */}
          <div className="xl:col-span-8 flex flex-col gap-8">
            
            {/* Top Sub-Card: Real-time Jitter Chart */}
            <div className="border border-[#1A1A2E] bg-[#08080E] p-6">
              <div className="font-mono text-[10px] text-[#5C6478] tracking-widest uppercase mb-4 flex justify-between">
                <span>LATENCY JITTER (LAST 30 SEGMENTS)</span>
                <span className="text-[#00D4FF]">STREAMING LIVE</span>
              </div>
              <div className="w-full h-[120px] relative">
                <svg
                  viewBox="0 0 580 80"
                  className="w-full h-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="580" y2="20" stroke="#1A1A2E" strokeDasharray="3,3" />
                  <line x1="0" y1="40" x2="580" y2="40" stroke="#1A1A2E" strokeDasharray="3,3" />
                  <line x1="0" y1="60" x2="580" y2="60" stroke="#1A1A2E" strokeDasharray="3,3" />

                  {/* Chart Line Path */}
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#00D4FF"
                    strokeWidth="1.5"
                    className="transition-all duration-300 ease-out"
                  />

                  {/* Glowing Pulse Dot at Head */}
                  {latencyHistory.length > 0 && (
                    <circle
                      cx={latencyHistory[latencyHistory.length - 1].x}
                      cy={latencyHistory[latencyHistory.length - 1].y}
                      r="3"
                      fill="#00D4FF"
                      className="filter drop-shadow-[0_0_3px_#00D4FF] animate-pulse"
                    />
                  )}
                </svg>
              </div>
              <div className="flex justify-between items-center text-[9px] text-[#5C6478] font-mono mt-2 uppercase">
                <span>40μs threshold limit</span>
                <span>Median: 23.4μs</span>
                <span>0μs baseline</span>
              </div>
            </div>

            {/* Bottom Sub-Card: Live Console Logger */}
            <div className="border border-[#1A1A2E] bg-[#08080E] p-6 flex flex-col h-[280px]">
              <div className="font-mono text-[10px] text-[#5C6478] tracking-widest uppercase mb-4 flex justify-between border-b border-[#1A1A2E] pb-3">
                <span>SUB-MICROSECOND EXECUTION STREAMS</span>
                <span className="text-[#F59E0B]">TICK LOGGER Connected</span>
              </div>
              <div
                ref={logContainerRef}
                className="flex-1 overflow-y-auto font-mono text-[10px] flex flex-col gap-1 pr-2 scrollbar-thin"
              >
                {logs.map((log, idx) => (
                  <div key={idx} className="flex items-center justify-between py-0.5 hover:bg-[#0F0F1A]/50 px-1 rounded-sm">
                    <div className="flex gap-4">
                      <span className="text-[#5C6478]">{log.time}</span>
                      <span className="text-[#00D4FF] w-14">{log.venue}</span>
                      <span
                        className={`w-10 font-bold ${
                          log.type === "FILL" ? "text-[#10B981]" : "text-[#8892A4]"
                        }`}
                      >
                        {log.type}
                      </span>
                      <span
                        className={
                          log.state === "buy"
                            ? "text-[#10B981]"
                            : log.state === "sell"
                            ? "text-[#EF4444]"
                            : "text-[#E8ECF4]"
                        }
                      >
                        {log.detail}
                      </span>
                    </div>
                    <span className="text-[#5C6478] font-medium">{log.latency}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Column 2: System Health & Link Status */}
          <div className="xl:col-span-4 flex flex-col gap-8">
            
            {/* System Health Grid */}
            <div className="border border-[#1A1A2E] bg-[#08080E] p-6">
              <div className="font-mono text-[10px] text-[#5C6478] tracking-widest uppercase mb-6 border-b border-[#1A1A2E] pb-3">
                <span>HARDWARE STATUS</span>
              </div>
              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <div className="text-[9px] text-[#5C6478] font-mono tracking-wider mb-1 uppercase">
                    FPGA LOAD
                  </div>
                  <div className="text-lg font-mono font-bold text-[#E8ECF4]">
                    {fpgaLoad}%
                  </div>
                </div>
                <div>
                  <div className="text-[9px] text-[#5C6478] font-mono tracking-wider mb-1 uppercase">
                    BANDWIDTH
                  </div>
                  <div className="text-lg font-mono font-bold text-[#E8ECF4]">
                    {bandwidth} Gbps
                  </div>
                </div>
                <div>
                  <div className="text-[9px] text-[#5C6478] font-mono tracking-wider mb-1 uppercase">
                    PACKET LOSS
                  </div>
                  <div className="text-lg font-mono font-bold text-[#10B981]">
                    0.000000%
                  </div>
                </div>
                <div>
                  <div className="text-[9px] text-[#5C6478] font-mono tracking-wider mb-1 uppercase">
                    FPGA CORE TEMP
                  </div>
                  <div className="text-lg font-mono font-bold text-[#F59E0B]">
                    {coreTemp}°C
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="text-[9px] text-[#5C6478] font-mono tracking-wider mb-1 uppercase">
                    TX QUEUE DEPTH
                  </div>
                  <div className="w-full bg-[#1A1A2E] h-1.5 mt-2 relative rounded-fulloverflow-hidden">
                    <div
                      className="bg-[#00D4FF] h-full transition-all duration-150"
                      style={{ width: `${queueDepth > 0 ? (queueDepth / 1024) * 100 + 10 : 0}%` }}
                    />
                  </div>
                  <div className="text-[9px] font-mono text-[#5C6478] text-right mt-1">
                    {queueDepth} / 1024 packets
                  </div>
                </div>
              </div>
            </div>

            {/* Exchange Link grid */}
            <div className="border border-[#1A1A2E] bg-[#08080E] p-6 flex-1">
              <div className="font-mono text-[10px] text-[#5C6478] tracking-widest uppercase mb-4 border-b border-[#1A1A2E] pb-3">
                <span>EXCHANGE BACKHAUL LINKS</span>
              </div>
              <div className="flex flex-col gap-3">
                {exchanges.map((ex) => (
                  <div key={ex.code} className="flex items-center justify-between py-1 border-b border-[#1A1A2E]/40 last:border-0">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#E8ECF4]">{ex.code}</span>
                        <span className="text-[8px] text-[#5C6478] uppercase tracking-wider">{ex.name}</span>
                      </div>
                      <div className="text-[8px] text-[#5C6478] font-mono mt-0.5">{ex.type}</div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs text-[#00D4FF] font-bold">
                        {ex.ping.toFixed(2)}
                        <span className="text-[9px] font-medium ml-0.5">{ex.ping < 10 ? "μs" : "ms"}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
