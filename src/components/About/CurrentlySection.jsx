"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../common/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  {
    id: "N.01",
    title: "Sheryians Coding School",
    meta: "Cohort 2.0",
    desc: "Sharpening full-stack fundamentals and creative development under mentor Ankur Prajapati.",
  },
  {
    id: "N.02",
    title: "MERN + Gen AI",
    meta: "Core Stack",
    desc: "Building full-stack products and shipping AI-powered features on top of them.",
  },
  {
    id: "N.03",
    title: "Open Collaborations",
    meta: "Availability",
    desc: "Taking on select web development and creative-dev projects & internships.",
  },
];

const CurrentlySection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.2)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#080808] text-white py-24 md:py-32 px-6 md:px-12 lg:px-20 font-display overflow-hidden"
    >
      {/* Background ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[500px] pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(255,77,0,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 text-xs md:text-sm uppercase tracking-[0.3em] font-bold text-white/40 mb-16">
          <span className="w-8 h-px bg-[#ff4D00]" />
          Right Now
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {ITEMS.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => (cardsRef.current[i] = el)}
              className="group relative bg-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col justify-between min-h-[300px] overflow-hidden transition-all duration-500 hover:bg-white/[0.04] hover:border-white/20 hover:shadow-[0_20px_40px_rgba(255,77,0,0.05)] hover:-translate-y-2 cursor-default"
            >
              {/* Subtle top border highlight on hover */}
              <span className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#ff4D00] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="flex items-center justify-between z-10 relative">
                <span className="font-mono text-[10px] tracking-[0.3em] text-[#ff4D00] border border-[#ff4D00]/20 bg-[#ff4D00]/10 rounded-full px-3 py-1">
                  {item.id}
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold">
                  {item.meta}
                </span>
              </div>
              
              <div className="z-10 relative">
                <h3 className="font-display2 uppercase text-2xl md:text-3xl leading-tight tracking-tight mb-5 mt-12 text-white/90 group-hover:text-white transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                  {item.desc}
                </p>
              </div>

              {/* Decorative radial gradient inside card on hover */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,77,0,0.1),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Magnetic>
            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-white/20 bg-transparent px-8 py-4 w-max text-sm uppercase tracking-[0.15em] font-display font-semibold text-white transition-all duration-500 hover:border-[#ff4D00]"
            >
              <span className="absolute inset-0 bg-[#ff4D00] -translate-x-[105%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <span className="relative z-10">Let&apos;s build something</span>
              <span className="relative z-10 ml-2 flex items-center justify-center w-8 h-8 rounded-full bg-white/10 group-hover:bg-white group-hover:text-[#ff4D00] transition-colors duration-300">
                <span className="-rotate-45 group-hover:rotate-0 transition-transform duration-500 ease-out">→</span>
              </span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};

export default CurrentlySection;
