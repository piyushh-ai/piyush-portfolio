"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../common/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const containerRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { yPercent: -40 },
        {
          yPercent: 0,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1.2, // numeric scrub = catch-up lag, feels smooth not jerky
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full z-0 overflow-hidden bg-[#0B0B0B]"
    >
      <footer
        ref={footerRef}
        className="relative w-full min-h-[560px] flex flex-col justify-between px-6 md:px-12 lg:px-20 pt-25 pb-10 text-white overflow-hidden"
      >
        {/* Signature: blueprint grid — continuity with About section */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Radial glow behind name for depth */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[400px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,77,0,0.08) 0%, transparent 70%)",
          }}
        />

        {/* Top: eyebrow + status badge */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold text-white/50">
            <span className="w-6 h-px bg-[#ff4D00]" />
            Let&apos;s Connect
          </div>
          <div className="hidden md:flex items-center gap-2 border border-white/15 rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-bold text-white/60">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4D00] animate-pulse" />
            Available for work
          </div>
        </div>

        {/* Big Name */}
        <div className="relative z-10 mt-6 md:mt-10">
          <h1 className="font-display2 uppercase leading-[0.85] tracking-tight text-[13vw] md:text-[10vw]">
            Piyush <span className="text-[#ff4D00]">Sirolia</span>
          </h1>
        </div>

        {/* Middle: Email CTA */}
        <div className="relative z-10 mt-14 md:mt-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <p className="max-w-xs text-sm text-white/50 font-display leading-relaxed">
            Got an idea worth building? I&apos;m currently taking on select
            projects let&apos;s talk.
          </p>

          <Link
            href="mailto:thepiyushsirolia@gmail.com"
            className="group inline-flex items-center gap-4 bg-white text-black rounded-full pl-6 pr-3 py-3 font-display font-medium text-sm md:text-base w-max hover:bg-[#ff4D00] hover:text-white transition-colors duration-300"
          >
            Let&apos;s Talk
            <span className="grid place-items-center w-8 h-8 rounded-full bg-black text-white group-hover:rotate-45 group-hover:bg-white group-hover:text-black transition-all duration-300">
              ↗
            </span>
          </Link>
        </div>

        {/* Bottom Section */}
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-10 border-t border-white/10 pt-8 mt-14">
          {/* Left: Copyright */}
          <div className="flex items-center gap-8 text-[11px] uppercase tracking-[0.1em] text-white/40 font-display">
            <span>© 2026 — Piyush</span>
            <Link href="/" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>

          {/* Right: Socials */}
          <div className="flex flex-col items-start md:items-end gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold mb-1">
              Socials
            </span>
            <div className="flex items-center gap-6 text-sm font-display text-white/70">
              {[
                {
                  name: "LinkedIn",
                  url: "https://www.linkedin.com/in/piyush-sirolia-070174369/",
                },
                {
                  name: "Instagram",
                  url: "https://www.instagram.com/piyush_sirolia",
                },
                { name: "Twitter", url: "https://x.com/Coder_Piyush22" },
                { name: "Github", url: "https://github.com/piyushh-ai" },
              ].map((social) => (
                <Magnetic key={social.name} href={social.url}>
                  <Link
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative hover:text-[#ff4D00] transition-colors"
                  >
                    {social.name}
                    <span className="absolute left-0 -bottom-1 w-0 h-px bg-[#ff4D00] group-hover:w-full transition-all duration-300" />
                  </Link>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
