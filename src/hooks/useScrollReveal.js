import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function useScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Track all ScrollTriggers created in this hook to clean them up on unmount
    const triggers = [];

    // 1. Standard scroll reveals (fade & translate up)
    const revealElements = document.querySelectorAll(".reveal-element");
    revealElements.forEach((el) => {
      const anim = gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
      if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
    });

    // 2. Staggered reveals for cards/grids
    const staggerContainers = document.querySelectorAll(".reveal-stagger-container");
    staggerContainers.forEach((container) => {
      const items = container.querySelectorAll(".reveal-stagger-item");
      if (items.length > 0) {
        const anim = gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08, // 80ms stagger delay per PRD
            ease: "power2.out",
            scrollTrigger: {
              trigger: container,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
        if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
      }
    });

    // 3. Splitting.js text/character split reveals
    const initSplitting = () => {
      if (window.Splitting) {
        const splitTextElements = document.querySelectorAll("[data-splitting]");
        if (splitTextElements.length > 0) {
          // Initialize Splitting
          window.Splitting();

          splitTextElements.forEach((el) => {
            const chars = el.querySelectorAll(".char");
            if (chars.length > 0) {
              const anim = gsap.fromTo(
                chars,
                { opacity: 0, y: 12 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.4,
                  stagger: 0.03,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none none",
                  },
                }
              );
              if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
            }
          });
        }
      }
    };

    // If Splitting.js is already loaded, init. Otherwise check back.
    if (window.Splitting) {
      initSplitting();
    } else {
      const checkSplitting = setInterval(() => {
        if (window.Splitting) {
          initSplitting();
          clearInterval(checkSplitting);
        }
      }, 100);
      return () => clearInterval(checkSplitting);
    }

    // Cleanup triggers on unmount
    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, []);
}
