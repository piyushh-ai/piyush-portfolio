"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: "01",
    title: "IMAGINE",
    desc: "I explore possibilities beyond the obvious, turning simple thoughts into bold concepts, visual directions, and experiences worth building.",
    quote: "Where ideas begin to take shape.",
  },
  {
    id: "02",
    title: "DESIGN",
    desc: "I shape interfaces, interactions, and motion with intention — balancing visual character with clarity, emotion, and purpose.",
    quote: "Making ideas feel as good as they look.",
  },
  {
    id: "03",
    title: "BUILD",
    desc: "From full-stack products to AI-powered experiences, I write the code that transforms creative ideas into functional, scalable digital experiences.",
    quote: "Turning concepts into things people can use.",
  },
  {
    id: "04",
    title: "EVOLVE",
    desc: "I experiment with new technologies, creative development, and AI to keep every project moving forward — never settling for what's already been done.",
    quote: "Always learning. Always pushing what's next.",
  },
];

const Process = () => {
  const wrapperRef = useRef(null);
  const pinnedRef = useRef(null);
  const itemRefs = useRef([]);
  const dotRefs = useRef([]);
  const progressLineRef = useRef(null);

  // Fix: disable browser scroll restoration so reload always starts at top
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = itemRefs.current;
      const dots = dotRefs.current;

      // Initial states
      items.forEach((item, i) => {
        const h1 = item.querySelector(".step-title");
        const meta = item.querySelector(".step-meta");
        const qt = item.querySelector(".step-quote");
        const id = item.querySelector(".step-id");
        const bar = item.querySelector(".step-bar");
        const glow = item.querySelector(".step-glow");

        if (i === 0) {
          gsap.set(h1, { scale: 1, opacity: 1, filter: "blur(0px)" });
          gsap.set(meta, { opacity: 1, y: 0 });
          gsap.set(qt, { opacity: 1, y: 0 });
          gsap.set(id, { opacity: 1 });
          gsap.set(bar, { scaleX: 1 });
          gsap.set(glow, { opacity: 0.6 });
          gsap.set(dots[i], { backgroundColor: "#ff4500", scale: 1.3 });
        } else {
          gsap.set(h1, { scale: 0.8, opacity: 0.08, filter: "blur(8px)" });
          gsap.set(meta, { opacity: 0, y: 24 });
          gsap.set(qt, { opacity: 0, y: 24 });
          gsap.set(id, { opacity: 0 });
          gsap.set(bar, { scaleX: 0 });
          gsap.set(glow, { opacity: 0 });
          gsap.set(dots[i], { backgroundColor: "#333", scale: 1 });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
          pin: pinnedRef.current,
          pinSpacing: false,
        },
      });

      // progress line fill across whole pinned section
      if (progressLineRef.current) {
        gsap.set(progressLineRef.current, {
          scaleY: 0,
          transformOrigin: "top",
        });
        tl.to(
          progressLineRef.current,
          { scaleY: 1, ease: "none", duration: steps.length - 1 },
          0,
        );
      }

      steps.forEach((_, i) => {
        if (i === 0) return;

        const prev = items[i - 1];
        const curr = items[i];

        const prevH1 = prev.querySelector(".step-title");
        const prevMeta = prev.querySelector(".step-meta");
        const prevQt = prev.querySelector(".step-quote");
        const prevId = prev.querySelector(".step-id");
        const prevBar = prev.querySelector(".step-bar");
        const prevGlow = prev.querySelector(".step-glow");

        const currH1 = curr.querySelector(".step-title");
        const currMeta = curr.querySelector(".step-meta");
        const currQt = curr.querySelector(".step-quote");
        const currId = curr.querySelector(".step-id");
        const currBar = curr.querySelector(".step-bar");
        const currGlow = curr.querySelector(".step-glow");

        const label = `step${i}`;
        tl.addLabel(label, i - 1);

        tl.to(
          prevH1,
          {
            scale: 0.8,
            opacity: 0.08,
            filter: "blur(8px)",
            duration: 1,
            ease: "power3.inOut",
          },
          label,
        );
        tl.to(
          prevMeta,
          { opacity: 0, y: -20, duration: 0.6, ease: "power2.in" },
          label,
        );
        tl.to(
          prevQt,
          { opacity: 0, y: -20, duration: 0.6, ease: "power2.in" },
          label,
        );
        tl.to(prevId, { opacity: 0, duration: 0.4 }, label);
        tl.to(prevBar, { scaleX: 0, duration: 0.5, ease: "power2.in" }, label);
        tl.to(prevGlow, { opacity: 0, duration: 0.5 }, label);
        tl.to(
          dots[i - 1],
          { backgroundColor: "#333", scale: 1, duration: 0.4 },
          label,
        );

        tl.to(
          currH1,
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",
          },
          `${label}+=0.15`,
        );
        tl.to(currGlow, { opacity: 0.6, duration: 0.8 }, `${label}+=0.15`);
        tl.to(
          currBar,
          { scaleX: 1, duration: 0.6, ease: "power2.out" },
          `${label}+=0.35`,
        );
        tl.to(
          currMeta,
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          `${label}+=0.4`,
        );
        tl.to(
          currQt,
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          `${label}+=0.5`,
        );
        tl.to(currId, { opacity: 1, duration: 0.4 }, `${label}+=0.2`);
        tl.to(
          dots[i],
          { backgroundColor: "#ff4500", scale: 1.3, duration: 0.4 },
          `${label}+=0.2`,
        );
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full bg-black font-display py-24"
      style={{ height: `${steps.length * 100}vh` }}
    >
      <div
        ref={pinnedRef}
        className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Ambient background — radial glow + subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          // style={{
          //   background:
          //     "radial-gradient(ellipse 80% 60% at 50% 45%, rgba(255,69,0,0.10), transparent 70%)",
          // }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          // style={{
          //   backgroundImage:
          //     "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          //   backgroundSize: "60px 60px",
          // }}
        />
        {/* Vignette so edges stay dark and center pops */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 0 200px 80px rgba(0,0,0,0.9)",
          }}
        />

        {/* Top labels */}
        <div className="absolute top-6 left-0 right-0 flex justify-between px-6 md:px-16 pointer-events-none z-10">
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.25em]">
            Process
          </span>
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.25em]">
            How I Work
          </span>
        </div>

        {/* Side progress rail */}
        <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 z-20">
          <div className="relative w-[2px] h-40 bg-white/10 overflow-hidden rounded-full">
            <div
              ref={progressLineRef}
              className="absolute top-0 left-0 w-full h-full bg-[#ff4500] rounded-full"
            />
          </div>
        </div>
        <div className="absolute right-[38px] md:right-[68px] top-1/2 -translate-y-1/2 flex flex-col justify-between h-40 z-20">
          {steps.map((step, i) => (
            <div key={step.id} className="flex items-center gap-2 justify-end">
              <span className="text-[9px] text-gray-500 tracking-widest hidden md:inline">
                {step.id}
              </span>
              <div
                ref={(el) => (dotRefs.current[i] = el)}
                className="w-2 h-2 rounded-full transition-colors"
              />
            </div>
          ))}
        </div>

        {/* Stacked steps */}
        <div className="relative w-full h-full flex items-center justify-center">
          {steps.map((step, index) => (
            <div
              key={step.id}
              ref={(el) => (itemRefs.current[index] = el)}
              className="absolute inset-0 flex flex-col items-center justify-center px-4 md:px-16"
            >
              <div className="relative w-full flex flex-col items-center max-w-6xl">
                {/* glow behind title */}
                <div
                  className="step-glow absolute inset-0 blur-3xl opacity-0 pointer-events-none"
                  // style={{
                  //   background:
                  //     "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,69,0,0.35), transparent 70%)",
                  // }}
                />

                {/* [ID] + Title */}
                <div className="w-full flex items-center relative">
                  <span className="step-id absolute left-0 text-[#ff4500] text-lg md:text-2xl font-mono tracking-widest z-10">
                    [{step.id}]
                  </span>
                  <h2 className="step-title relative w-full text-[18vw] md:text-[15vw] tracking-tighter leading-none uppercase text-white font-bold text-center">
                    {step.title}
                  </h2>
                </div>

                {/* animated underline accent */}
                <div className="w-full flex justify-center mt-2">
                  <div className="step-bar h-[2px] w-24 md:w-40 bg-[#ff4500] origin-center" />
                </div>

                {/* Description */}
                <div className="step-meta w-full flex justify-end mt-4">
                  <p className="text-[0.55rem] md:text-[0.65rem] uppercase tracking-[0.18em] text-gray-400 leading-relaxed text-right max-w-[300px] md:max-w-[480px]">
                    {step.desc}
                  </p>
                </div>
              </div>

              {/* Quote */}
              <div className="step-quote w-full max-w-6xl mt-10 flex flex-col items-center text-center">
                <span className="text-[#ff4500] text-2xl md:text-3xl leading-none mb-1 font-serif">
                  &quot;
                </span>
                <p className="text-gray-400 text-sm md:text-xl font-light tracking-wide italic">
                  {step.quote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Process;
