"use client";
import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import TextReveal from "../TextReveal";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────
   Sub-component: circular photo pill
───────────────────────────────────────── */
const PhotoPill = ({ src, alt, objectPosition = "center", size = "lg" }) => {
  const dim =
    size === "sm"
      ? "h-14 w-14 md:h-18 md:w-18 lg:h-22 lg:w-22"
      : "h-18 w-18 md:h-24 md:w-24 lg:h-30 lg:w-30";

  return (
    <div
      className={`relative ${dim} rounded-full overflow-hidden shrink-0
                  ring-1 ring-[#ff4D00]/60 grayscale hover:grayscale-0
                  transition-all duration-500 ease-out`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 7.5rem, (min-width: 768px) 6rem, 4.5rem"
        className="object-cover"
        style={{ objectPosition }}
        priority
      />
    </div>
  );
};

/* ─────────────────────────────────────────
   Sub-component: stat chip
───────────────────────────────────────── */
const Stat = ({ value, label }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-white font-display3 text-2xl md:text-3xl font-bold leading-none">
      {value}
    </span>
    <span className="text-white/35 font-display text-[10px] md:text-xs uppercase tracking-[0.2em]">
      {label}
    </span>
  </div>
);

/* ─────────────────────────────────────────
   Main Hero
───────────────────────────────────────── */
const Hero = () => {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const line1Ref = useRef(null); // "I DESIGN WHAT"       ← from LEFT
  const line2Ref = useRef(null); // pill + "PEOPLE FEEL." ← from RIGHT
  const line3Ref = useRef(null); // "I BUILD WHAT"        ← from LEFT
  const line4Ref = useRef(null); // "PEOPLE USE." + pill  ← from RIGHT
  const rightColRef = useRef(null); // bio + CTAs            ← fade up

  useGSAP(
    () => {
      // ── shared scroll config ──────────────────────────────
      const scrollConfig = {
        trigger: sectionRef.current,
        start: "top 12%", // when hero's top = viewport top
        end: "bottom top", // when hero scrolls fully off screen
        scrub: 1.8, // smooth, slight lag behind scroll
      };

      // ── headline parallax ─────────────────────────────────
      // Odd lines drift RIGHT, even lines drift LEFT
      // Varying x amounts create depth illusion (further = faster)
      gsap.to(line1Ref.current, {
        x: "16%",
        opacity: 0.25,
        ease: "none",
        scrollTrigger: scrollConfig,
      });
      gsap.to(line2Ref.current, {
        x: "-12%",
        opacity: 0.25,
        ease: "none",
        scrollTrigger: scrollConfig,
      });
      gsap.to(line3Ref.current, {
        x: "12%",
        opacity: 0.25,
        ease: "none",
        scrollTrigger: scrollConfig,
      });
      gsap.to(line4Ref.current, {
        x: "-16%",
        opacity: 0.25,
        ease: "none",
        scrollTrigger: scrollConfig,
      });

      // ── supporting elements fade out ──────────────────────
      gsap.to(eyebrowRef.current, {
        opacity: 0,
        y: -14,
        ease: "none",
        scrollTrigger: scrollConfig,
      });
      gsap.to(rightColRef.current, {
        opacity: 0,
        y: -20,
        ease: "none",
        scrollTrigger: scrollConfig,
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip
                 h-[calc(100svh-6.75rem)] md:h-[calc(100svh-8.75rem)] lg:h-[80vh]
                 w-full flex flex-col px-6 md:px-12 lg:px-20"
    >
      {/* ── Eyebrow row ── */}
      <div
        ref={eyebrowRef}
        className="flex items-center justify-between flex-none mb-8 md:mb-10"
      >
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff4D00] animate-pulse" />
          <p className="uppercase tracking-[0.35em] text-[10px] md:text-xs text-white/50 font-display">
            Creative Developer — Full Stack + Gen AI
          </p>
        </div>
        <p className="hidden md:block text-white/50 font-display text-xs uppercase tracking-[0.25em]">
          Based in India
        </p>
      </div>

      {/* ── Main headline + right column ── */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 flex-1 min-h-0">
        {/* LEFT — big display type */}
        <div className="flex flex-col justify-end">
          {/* Line 1 — from LEFT */}
          <h1
            ref={line1Ref}
            className="tracking-wider font-display2 text-white
                       text-[clamp(2.4rem,7vw,6.2rem)] leading-[0.92]"
          >
            I DESIGN WHAT
          </h1>

          {/* Line 2 — from RIGHT */}
          <div
            ref={line2Ref}
            className="flex flex-wrap items-center gap-4 md:gap-5 my-1 pl-30"
          >
            <PhotoPill
              src="/images/piyush-image.jpeg"
              alt="Piyush Sirolia"
              objectPosition="center top"
            />
            <h1
              className="font-bold tracking-wider font-display3
                         text-[clamp(2.4rem,7vw,6.2rem)] leading-[0.92] text-[#ff4D00]"
            >
              PEOPLE{" "}
              <span className="text-white font-display2 font-normal">
                FEEL.
              </span>
            </h1>
          </div>

          {/* Line 3 — from LEFT */}
          <h1
            ref={line3Ref}
            className="tracking-wider font-display2 text-white
                       text-[clamp(2.4rem,7vw,6.2rem)] leading-[0.92]"
          >
            I BUILD WHAT
          </h1>

          {/* Line 4 — from RIGHT */}
          <div
            ref={line4Ref}
            className="flex flex-wrap items-center gap-4 md:gap-5 mt-1 pl-30"
          >
            <h1
              className="font-bold tracking-wider font-display3
                         text-[clamp(2.4rem,7vw,6.2rem)] leading-[0.92] text-[#ff4D00]
                         md:ml-20 lg:ml-28"
            >
              PEOPLE{" "}
              <span className="text-white font-display2 font-normal">USE.</span>
            </h1>
            <PhotoPill
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bGFwdG9wfGVufDB8fDB8fHww"
              alt="Working on a laptop"
            />
          </div>
        </div>

        {/* RIGHT — bio + CTAs (fade up) */}
        <div
          ref={rightColRef}
          className="flex flex-col justify-end gap-6 lg:max-w-sm xl:max-w-md shrink-0"
        >
          {/* thin accent line */}
          <div className="w-10 h-px bg-[#ff4D00]" />

          <p className="text-white/45 text-base md:text-lg leading-relaxed tracking-wide font-display">
            I&apos;m a creative developer blending design, full-stack
            engineering, and Generative AI to turn ideas into meaningful digital
            experiences products that don&apos;t just work,{" "}
            <span className="text-white/80 italic">they feel right.</span>
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {/* Primary */}
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2
                         bg-[#ff4D00] text-white
                         px-6 py-3 text-sm uppercase tracking-[0.15em] font-display font-semibold
                         transition-colors duration-300 ease-out"
            >
              <TextReveal hoverColor="text-black">
                Let&apos;s Collaborate
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </TextReveal>
            </Link>

            {/* Secondary */}
            <Link
              href="/resume/piyush_cv_final.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2
                         border border-white/25 text-white/70
                         px-6 py-3 text-sm uppercase tracking-[0.15em] font-display
                         hover:border-[#ff4D00]
                         transition-colors duration-300 ease-out"
            >
              <TextReveal hoverColor="text-[#ff4D00]">View Resume</TextReveal>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
