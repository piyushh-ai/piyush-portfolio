"use client";
import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../common/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const AboutIntro = () => {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const imgWrapRef = useRef(null);
  const subRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
      )
        // Clip-path reveal for the text lines
        .fromTo(
          [line1Ref.current, line2Ref.current, line3Ref.current],
          { yPercent: 100, rotate: 2 },
          { yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.15 },
          "-=0.4",
        )
        .fromTo(
          imgWrapRef.current,
          { opacity: 0, scale: 0.8, rotate: 10, y: 40 },
          { opacity: 1, scale: 1, rotate: -6, y: 0, duration: 1.2, ease: "back.out(1.5)" },
          "-=0.9",
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.6",
        );

      // Parallax and fade as section leaves
      gsap.to(sectionRef.current.querySelector(".intro-inner"), {
        yPercent: -15,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#080808] text-white overflow-hidden
                 h-screen flex flex-col justify-center
                 px-6 md:px-12 lg:px-20 pt-48 pb-20 font-display z-10 -mt-32"
    >
      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Blueprint Grid Signature */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] md:w-[70%] h-[500px] pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,77,0,0.15) 0%, rgba(255,77,0,0.02) 40%, transparent 70%)",
        }}
      />

      <div className="intro-inner relative z-10">
        <div
          ref={eyebrowRef}
          className="flex items-center gap-3 text-xs md:text-sm uppercase tracking-[0.35em] font-bold text-white/40 mb-12"
        >
          <span className="w-8 h-px bg-[#ff4D00]" />
          About Me
        </div>

        <div className="relative w-full flex items-center justify-between">
          {/* Left Text Block */}
          <div className="flex flex-col gap-1 md:gap-2 z-10">
            <div className="overflow-hidden pb-2">
              <h1
                ref={line1Ref}
                className="font-display2 uppercase text-white leading-[0.85] tracking-tight origin-bottom-left"
                style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}
              >
                CODE IS THE
              </h1>
            </div>
            
            <div className="overflow-hidden pb-2">
              <h1
                ref={line2Ref}
                className="font-display2 uppercase leading-[0.85] tracking-tight origin-bottom-left"
                style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}
              >
                <span className="text-[#ff4D00]">CANVAS</span>
              </h1>
            </div>

            <div className="overflow-hidden pb-2">
               <h1
                  ref={line3Ref}
                  className="font-display2 uppercase leading-[0.85] tracking-tight origin-bottom-left"
                  style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}
                >
                  <span className="text-white">I PAINT ON.</span>
               </h1>
            </div>
          </div>

          {/* Right Portrait Image */}
          <div className="absolute right-0 md:right-10 top-1/2 -translate-y-1/2 z-20 hidden sm:block">
            <Magnetic>
              <div
                ref={imgWrapRef}
                className="relative w-40 h-52 md:w-56 md:h-72 lg:w-[280px] lg:h-[360px] shrink-0 -rotate-6
                           border-4 border-[#080808] ring-1 ring-white/15 overflow-hidden
                           shadow-[0_30px_60px_rgba(255,77,0,0.15)] group cursor-pointer"
              >
                <Image
                  src="/images/piyush.jpeg"
                  alt="Piyush Sirolia"
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-[#ff4D00] mix-blend-multiply opacity-20 group-hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
              </div>
            </Magnetic>
          </div>
        </div>

        <p
          ref={subRef}
          className="mt-14 max-w-2xl text-white/50 text-base md:text-xl leading-relaxed font-display"
        >
          Full-stack developer and Generative AI enthusiast, currently
          sharpening the craft at{" "}
          <strong className="text-white/90 font-medium">Sheryians Coding School</strong>{" "}
          under Cohort 2.0. I like my interfaces the way I like my code—
          <span className="italic text-white/70">clean, intentional, and a little bit alive.</span>
        </p>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-6 md:left-12 lg:left-20 flex items-center gap-3 text-white/30 text-[10px] uppercase tracking-[0.3em] z-10">
        <span className="w-2 h-2 rounded-full bg-[#ff4D00] animate-bounce" />
        Scroll to explore
      </div>
    </section>
  );
};

export default AboutIntro;
