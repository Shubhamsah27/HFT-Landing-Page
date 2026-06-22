"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function GlobalBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrameId;
    let handleMouseMove, handleScroll, handleResize;

    try {
      let width = window.innerWidth;
      let height = window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 2000);
      
      // Set initial camera position
      camera.position.z = 350;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);

      // Ultra-high density configuration
      const isMobile = window.innerWidth < 768;
      const particleCount = isMobile ? 300 : 800;
      const connectionDist = 160;
      const connectionDistSq = connectionDist * connectionDist;

      // Particles Geometry - spread out vertically to span the scroll height
      const positions = new Float32Array(particleCount * 3);
      const velocities = [];
      
      // Vertical span corresponds to the page height
      const verticalSpread = isMobile ? 800 : 1400;

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() * 2 - 1) * 500;
        positions[i * 3 + 1] = (Math.random() * 2 - 1) * verticalSpread;
        positions[i * 3 + 2] = (Math.random() * 2 - 1) * 100;

        velocities.push({
          x: (Math.random() * 2 - 1) * 0.12,
          y: (Math.random() * 2 - 1) * 0.12,
          z: (Math.random() * 2 - 1) * 0.04,
        });
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      // Helper to generate a round glowing dot texture dynamically
      const createCircleTexture = () => {
        const c = document.createElement("canvas");
        c.width = 16;
        c.height = 16;
        const ctx = c.getContext("2d");
        const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        grad.addColorStop(0, "rgba(0, 212, 255, 0.95)");
        grad.addColorStop(0.4, "rgba(0, 212, 255, 0.4)");
        grad.addColorStop(1, "rgba(0, 212, 255, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
        return new THREE.CanvasTexture(c);
      };

      const material = new THREE.PointsMaterial({
        size: 7,
        map: createCircleTexture(),
        transparent: true,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      });

      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      // Pre-allocated line segments for zero per-frame allocation
      const maxConnections = isMobile ? 600 : 2500;
      const linePositions = new Float32Array(maxConnections * 2 * 3);
      const lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(linePositions, 3)
      );
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.25,
      });
      const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lineSegments);

      // Parallax tracking
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;

      let targetScrollY = 0;
      let currentScrollY = 0;

      handleMouseMove = (e) => {
        targetX = (e.clientX - window.innerWidth / 2) * 0.04;
        targetY = (e.clientY - window.innerHeight / 2) * 0.04;
      };

      handleScroll = () => {
        targetScrollY = window.scrollY;
      };

      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("scroll", handleScroll, { passive: true });

      // Animation Loop
      const animate = () => {
        const posAttr = geometry.attributes.position;
        const posArr = posAttr.array;

        // Update particle positions in their boundaries
        for (let i = 0; i < particleCount; i++) {
          posArr[i * 3] += velocities[i].x;
          posArr[i * 3 + 1] += velocities[i].y;
          posArr[i * 3 + 2] += velocities[i].z;

          // Boundaries checks
          if (Math.abs(posArr[i * 3]) > 550) velocities[i].x *= -1;
          if (Math.abs(posArr[i * 3 + 1]) > verticalSpread + 100) velocities[i].y *= -1;
          if (Math.abs(posArr[i * 3 + 2]) > 150) velocities[i].z *= -1;
        }
        posAttr.needsUpdate = true;

        // Calculate connections using pre-allocated array (zero garbage collection)
        let lineIndex = 0;
        for (let i = 0; i < particleCount; i++) {
          for (let j = i + 1; j < particleCount; j++) {
            const dx = posArr[i * 3] - posArr[j * 3];
            const dy = posArr[i * 3 + 1] - posArr[j * 3 + 1];
            const dz = posArr[i * 3 + 2] - posArr[j * 3 + 2];
            const distSq = dx * dx + dy * dy + dz * dz;

            if (distSq < connectionDistSq && lineIndex < maxConnections) {
              const offset = lineIndex * 6;
              
              linePositions[offset] = posArr[i * 3];
              linePositions[offset + 1] = posArr[i * 3 + 1];
              linePositions[offset + 2] = posArr[i * 3 + 2];
              
              linePositions[offset + 3] = posArr[j * 3];
              linePositions[offset + 4] = posArr[j * 3 + 1];
              linePositions[offset + 5] = posArr[j * 3 + 2];
              
              lineIndex++;
            }
          }
        }
        lineGeometry.attributes.position.needsUpdate = true;
        lineGeometry.setDrawRange(0, lineIndex * 2);

        // Smooth mouse parallax interpolation
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;
        
        // Smooth scroll parallax interpolation
        currentScrollY += (targetScrollY - currentScrollY) * 0.05;

        // Adjust camera and scene rotation based on scrolling & mouse interaction
        camera.position.x = currentX;
        camera.position.y = -currentScrollY * 0.35 - currentY; // Scroll descends through the constellation
        
        // Slightly rotate constellation as we scroll/move mouse to enhance 3D depth
        scene.rotation.y = currentScrollY * 0.0002 + currentX * 0.0005;
        scene.rotation.x = currentScrollY * 0.0001;

        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };
      animate();

      // Resize Handler
      handleResize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };
      window.addEventListener("resize", handleResize, { passive: true });

    } catch (e) {
      console.warn("WebGL initialization failed, falling back to static background:", e);
    }

    // Clean up
    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (handleMouseMove) window.removeEventListener("mousemove", handleMouseMove);
      if (handleScroll) window.removeEventListener("scroll", handleScroll);
      if (handleResize) window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-[-1] pointer-events-none"
    />
  );
}
