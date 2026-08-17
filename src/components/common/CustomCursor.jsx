"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function CustomCursor() {
  const dotRef = useRef(null);   // inner dot — follows mouse instantly
  const ringRef = useRef(null);  // outer ring — smooth exponential lerp

  useGSAP(() => {
    // Center both elements on the coordinate
    gsap.set([dotRef.current, ringRef.current], {
      xPercent: -50,
      yPercent: -50,
    });

    let mouse = { x: -200, y: -200 };
    let ring  = { x: -200, y: -200 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      // Dot follows instantly — always snappy & responsive
      gsap.set(dotRef.current, { x: mouse.x, y: mouse.y });
    };

    // Lenis-style exponential lerp: frame-rate independent
    const DAMPING = 8; // lower = more lag, higher = snappier (try 5–12)

    const tick = (time, deltaTime) => {
      const lerpAmt = 1 - Math.exp(-DAMPING * (deltaTime / 1000));
      ring.x += (mouse.x - ring.x) * lerpAmt;
      ring.y += (mouse.y - ring.y) * lerpAmt;
      gsap.set(ringRef.current, { x: ring.x, y: ring.y });
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0); // prevent jumps on tab switch

    const handleMouseOver = (e) => {
      if (e.target.closest("a, button, [role='button'], .cursor-pointer")) {
        // Dot shrinks & fades on hover
        gsap.to(dotRef.current, {
          scale: 0,
          opacity: 0,
          duration: 0.25,
          ease: "power2.out",
        });
        // Ring expands & fills — acts as the cursor on hover
        gsap.to(ringRef.current, {
          width: 56,
          height: 56,
          opacity: 1,
          duration: 0.35,
          ease: "power2.out",
        });
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest("a, button, [role='button'], .cursor-pointer")) {
        // Dot back to normal
        gsap.to(dotRef.current, {
          scale: 1,
          opacity: 1,
          duration: 0.25,
          ease: "power2.out",
        });
        // Ring shrinks back
        gsap.to(ringRef.current, {
          width: 36,
          height: 36,
          opacity: 0.8,
          duration: 0.35,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover",  handleMouseOver);
    window.addEventListener("mouseout",   handleMouseOut);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover",  handleMouseOver);
      window.removeEventListener("mouseout",   handleMouseOut);
    };
  }, []);

  return (
    <>
      {/*
        mix-blend-mode: difference is the KEY trick:
          - on black  bg → white  cursor  (255 - 0   = 255)
          - on white  bg → black  cursor  (255 - 255 = 0)
          - on orange bg → cyan   cursor  (complementary)
        Both elements stay pure white in DOM; the blend mode does all the work.
        This is exactly how top design-studio cursors work (Locomotive, AKQA, etc.)
      */}

      {/* Outer ring — smooth trailing, adaptive color */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] hidden md:block rounded-full"
        style={{
          width: 36,
          height: 36,
          border: "1.5px solid white",
          opacity: 0.8,
          mixBlendMode: "difference",
        }}
      />

      {/* Inner dot — snappy, instant, adaptive color */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block rounded-full"
        style={{
          width: 8,
          height: 8,
          backgroundColor: "white",
          mixBlendMode: "difference",
        }}
      />
    </>
  );
}
