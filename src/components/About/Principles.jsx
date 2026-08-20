"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  {
    id: "01",
    title: "MOTION SHOULD MEAN SOMETHING",
    desc: "Animation is a way of explaining things. Every scroll trigger, every hover state should guide the eye or make an interaction clearer. If it's only there to look nice, I cut it.",
    tags: ["PURPOSEFUL MOTION", "SCROLL CHOREOGRAPHY", "MICRO-INTERACTIONS"],
  },
  {
    id: "02",
    title: "CODE THAT OUTLIVES THE DEMO",
    desc: "It's easy to make something work once. I care about structure that survives a second feature request — clean components, sane state, and code the next person (often future me) can actually read.",
    tags: ["CLEAN ARCHITECTURE", "MERN", "READABLE CODE"],
  },
  {
    id: "03",
    title: "AI IS A TOOL, NOT A CRUTCH",
    desc: "I build with Generative AI to move faster and unlock features that weren't possible before — not to skip understanding what I'm shipping. Every AI feature earns its place the same way any other feature does.",
    tags: ["GEN AI", "LLM INTEGRATION", "PRACTICAL AI"],
  },
  {
    id: "04",
    title: "TASTE IS A SKILL, NOT A GIFT",
    desc: "Good UI isn't luck. It comes from looking closely at things that feel right, asking why, and rebuilding until the version in my head matches the one on screen.",
    tags: ["UI DETAIL", "ITERATION", "DESIGN SENSE"],
  },
];

const PrincipleRow = ({ item, index, isOpen, onOpen, onClose, isFinePointer }) => {
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const tagsRef = useRef([]);

  const handlers = isFinePointer
    ? { 
        onMouseEnter: () => onOpen(index),
        onMouseLeave: () => onClose()
      }
    : { onClick: () => (isOpen ? onClose() : onOpen(index)) };

  return (
    <div
      className={`group relative border-b border-[#111111]/10 cursor-pointer transition-colors duration-500 ${
        isOpen ? "bg-[#111111]/[0.03]" : "hover:bg-[#111111]/[0.02]"
      }`}
      {...handlers}
    >
      <div className="flex items-center justify-between py-8 md:py-12 gap-6">
        <div className="flex items-baseline gap-4 md:gap-8 min-w-0">
          <span
            className={`font-mono text-xs md:text-sm tracking-widest shrink-0 transition-colors duration-500 ${
              isOpen ? "text-[#ff4D00]" : "text-[#111111]/20 group-hover:text-[#ff4D00]"
            }`}
          >
            {item.id}
          </span>
          <h3
            ref={titleRef}
            className={`font-display2 uppercase leading-[0.95] tracking-tight transition-all duration-500 ${
              isOpen ? "text-[#111111] translate-x-2" : "text-[#111111]/40 group-hover:text-[#111111] group-hover:translate-x-2"
            }`}
            style={{ fontSize: "clamp(1.5rem, 4.5vw, 3.5rem)" }}
          >
            {item.title}
          </h3>
        </div>

        <div className="flex items-center gap-4 md:gap-8 shrink-0">
          <span className="hidden lg:inline font-mono text-[10px] tracking-[0.25em] text-[#111111]/30 uppercase transition-opacity duration-300">
            {isOpen ? "Expanded" : "Expand"}
          </span>
          {/* Custom Animated Arrow/Cross */}
          <div
            className={`relative w-10 h-10 md:w-12 md:h-12 rounded-full border flex items-center justify-center transition-all duration-500 ${
              isOpen
                ? "border-[#ff4D00] bg-[#ff4D00] text-white"
                : "border-[#111111]/20 text-[#111111]/60 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#E5E5E3]"
            }`}
          >
            <svg
              className={`w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                isOpen ? "rotate-[135deg]" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path strokeLinecap="square" strokeLinejoin="miter" d="M12 4v16m8-8H4" />
            </svg>
          </div>
        </div>
      </div>

      {/* Expandable content — CSS grid-rows trick */}
      <div
        className="grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div ref={contentRef} className="overflow-hidden">
          <div className="pb-10 md:pb-12 pl-0 lg:pl-16 flex flex-col md:flex-row md:items-start gap-8 md:gap-12">
            <p className="text-[#111111]/80 text-sm md:text-lg leading-relaxed max-w-2xl font-medium font-display">
              {item.desc}
            </p>
            <div className="flex flex-wrap gap-2 shrink-0 md:max-w-[250px]">
              {item.tags.map((tag, i) => (
                <span
                  key={tag}
                  ref={(el) => (tagsRef.current[i] = el)}
                  className={`text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold border rounded-full px-4 py-2 transition-all duration-700 delay-[${i * 100}ms] ${
                    isOpen 
                      ? "opacity-100 translate-y-0 border-[#111111]/20 text-[#111111]/60 bg-white/50" 
                      : "opacity-0 translate-y-4 border-transparent text-transparent"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Principles = () => {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isFinePointer, setIsFinePointer] = useState(true);
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    
    const handleChange = (e) => setIsFinePointer(e.matches);
    
    // Set initial value safely
    handleChange(mediaQuery);

    mediaQuery.addEventListener("change", handleChange);
    
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        },
      );
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        },
      );
      gsap.fromTo(
        listRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.2,
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#E5E5E3] text-[#111111] py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-20 font-display overflow-hidden"
    >
      {/* blueprint grid, continuity with the rest of the site */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#111111 1px, transparent 1px), linear-gradient(90deg, #111111 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 w-full">
        <div
          ref={eyebrowRef}
          className="flex items-center gap-3 text-xs md:text-sm uppercase tracking-[0.3em] font-semibold text-[#111111]/50 mb-10"
        >
          <span className="w-8 h-px bg-[#ff4D00]" />
          Principles
        </div>

        <h2
          ref={headlineRef}
          className="font-display2 uppercase leading-[0.9] tracking-tight mb-16 md:mb-24"
          style={{ fontSize: "clamp(3rem, 7.5vw, 6.5rem)" }}
        >
          HOW I THINK <br className="hidden md:block" />
          ABOUT <span className="text-[#ff4D00]">DESIGN.</span>
        </h2>

        <div ref={listRef} className="w-full border-t border-[#111111]/20">
          {PRINCIPLES.map((item, index) => (
            <PrincipleRow
              key={item.id}
              item={item}
              index={index}
              isOpen={activeIndex === index}
              onOpen={setActiveIndex}
              onClose={() => setActiveIndex(-1)}
              isFinePointer={isFinePointer}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Principles;
