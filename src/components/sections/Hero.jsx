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
  const canvasRef = useRef(null);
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

      // Schedule next update at a random interval
      timerId = setTimeout(updateOrderBook, 80 + Math.random() * 120);
    };

    let timerId = setTimeout(updateOrderBook, 150);
    return () => clearTimeout(timerId);
  }, []);

  // Three.js Generative Particle Network Background
  useEffect(() => {
    if (typeof window === "undefined" || !window.THREE) return;
    const THREE = window.THREE;

    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 250;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    // Responsive configurations
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 200 : 800;
    const connectionDist = 100;

    // Particles Geometry
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    for (let i = 0; i < particleCount; i++) {
      // Spread particles in a 3D box
      positions[i * 3] = (Math.random() * 2 - 1) * 300;
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * 300;
      positions[i * 3 + 2] = (Math.random() * 2 - 1) * 100;

      // Velocities
      velocities.push({
        x: (Math.random() * 2 - 1) * 0.15,
        y: (Math.random() * 2 - 1) * 0.15,
        z: (Math.random() * 2 - 1) * 0.05,
      });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Shader Material for Custom circular points
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color("#00D4FF") },
      },
      vertexShader: `
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = 1.8 * (300.0 / -mvPosition.z);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        void main() {
          vec2 circ = gl_PointCoord - vec2(0.5);
          if (dot(circ, circ) > 0.25) discard;
          gl_FragColor = vec4(uColor, 0.7);
        }
      `,
      transparent: true,
      depthTest: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Line segments geometry (Only on Desktop)
    let lineSegments = null;
    let lineGeometry = null;
    if (!isMobile) {
      lineGeometry = new THREE.BufferGeometry();
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.1,
      });
      lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lineSegments);
    }

    // Parallax mouse variables
    let targetX = 0;
    let targetY = 0;
    const handleMouseMove = (e) => {
      targetX = (e.clientX - window.innerWidth / 2) * 0.05;
      targetY = (e.clientY - window.innerHeight / 2) * 0.05;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    let animationFrameId;
    const animate = () => {
      const posAttr = geometry.attributes.position;
      
      // Update particle positions
      for (let i = 0; i < particleCount; i++) {
        posAttr.array[i * 3] += velocities[i].x;
        posAttr.array[i * 3 + 1] += velocities[i].y;
        posAttr.array[i * 3 + 2] += velocities[i].z;

        // Boundaries check
        if (Math.abs(posAttr.array[i * 3]) > 300) velocities[i].x *= -1;
        if (Math.abs(posAttr.array[i * 3 + 1]) > 300) velocities[i].y *= -1;
        if (Math.abs(posAttr.array[i * 3 + 2]) > 100) velocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      // Update lines dynamically (Desktop only)
      if (!isMobile && lineGeometry) {
        const linePos = [];
        const arr = posAttr.array;
        for (let i = 0; i < particleCount; i++) {
          for (let j = i + 1; j < particleCount; j++) {
            const dx = arr[i * 3] - arr[j * 3];
            const dy = arr[i * 3 + 1] - arr[j * 3 + 1];
            const dz = arr[i * 3 + 2] - arr[j * 3 + 2];
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
            
            if (dist < connectionDist) {
              linePos.push(arr[i * 3], arr[i * 3 + 1], arr[i * 3 + 2]);
              linePos.push(arr[j * 3], arr[j * 3 + 1], arr[j * 3 + 2]);
            }
          }
        }
        lineGeometry.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(linePos, 3)
        );
      }

      // Parallax smooth interpolation
      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (-targetY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // Resize Handler
    const handleResize = () => {
      if (!canvasRef.current) return;
      const w = canvasRef.current.clientWidth;
      const h = canvasRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <section className="relative min-h-[100vh] w-full flex items-center overflow-hidden bg-[#040406] px-6 md:px-12 pt-[80px]">
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      />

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
