"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/* ─────────────────────────────────────────
   Single infinite marquee row.
   direction: "left" | "right"
   outline: true → hollow stroked text (for the back row, depth effect)
───────────────────────────────────────── */
const MarqueeRow = ({ items, direction = "left", speed = 40, outline = false }) => {
  const trackRef = useRef(null);

  useGSAP(() => {
    const track = trackRef.current;
    if (!track) return;

    // Track is duplicated content (2x) — animate exactly -50% for a seamless loop
    const distance = track.scrollWidth / 2;
    const duration = distance / speed;

    const tween = gsap.fromTo(
      track,
      { xPercent: direction === "left" ? 0 : -50 },
      {
        xPercent: direction === "left" ? -50 : 0,
        duration,
        ease: "none",
        repeat: -1,
      },
    );

    const el = track.parentElement.parentElement; // the section
    const slow = () => gsap.to(tween, { timeScale: 0.15, duration: 1.2, ease: "power2.out" });
    const resume = () => gsap.to(tween, { timeScale: 1, duration: 1.2, ease: "power2.out" });

    el.addEventListener("mouseenter", slow);
    el.addEventListener("mouseleave", resume);

    return () => {
      el.removeEventListener("mouseenter", slow);
      el.removeEventListener("mouseleave", resume);
      tween.kill();
    };
  }, [items, direction, speed]);

  const content = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden">
      <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
        {content.map((item, i) => (
          <div key={i} className="flex items-center shrink-0 group/item">
            <span
              className={`font-display2 uppercase leading-none px-6 md:px-12 transition-all duration-700 ${
                outline ? "text-transparent" : "text-white group-hover/item:text-[#ff4D00] group-hover/item:drop-shadow-[0_0_20px_rgba(255,77,0,0.6)]"
              }`}
              style={{
                fontSize: "clamp(3rem, 7vw, 6rem)",
                WebkitTextStroke: outline ? "1.5px rgba(255,255,255,0.15)" : undefined,
              }}
            >
              {item}
            </span>
            <span className="w-3 h-3 rounded-full bg-[#ff4D00] shrink-0 opacity-50" />
          </div>
        ))}
      </div>
    </div>
  );
};

const ROW_1 = ["REACT", "NEXT.JS", "NODE.JS", "MONGODB", "EXPRESS", "TYPESCRIPT"];
const ROW_2 = ["GSAP", "GENERATIVE AI", "TAILWIND", "MERN", "AI AGENTS", "FRAMER"];

const SkillsMarquee = () => {
  return (
    <section className="relative w-full bg-[#080808] py-20 md:py-32 overflow-hidden border-y border-white/5 cursor-default">
      {/* Edge fading masks */}
      <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-6 md:gap-8 -rotate-2 md:-rotate-3 scale-[1.05]">
        <MarqueeRow items={ROW_1} direction="left" speed={60} />
        <MarqueeRow items={ROW_2} direction="right" speed={60} outline />
      </div>
    </section>
  );
};

export default SkillsMarquee;
