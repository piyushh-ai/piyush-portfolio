"use client";
import React, { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import Magnetic from "../common/Magnetic";

const ContactPage = () => {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const textRef = useRef(null);
  const linksRefs = useRef([]);

  const socials = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/piyush-sirolia-070174369/" },
    { name: "Twitter / X", url: "https://x.com/Coder_Piyush22" },
    { name: "Instagram", url: "https://www.instagram.com/piyush_sirolia" },
    { name: "GitHub", url: "https://github.com/piyushh-ai" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for entrance animations
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        headlineRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
      )
      .fromTo(
        textRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo(
        linksRefs.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out"
        },
        "-=0.6"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full min-h-[90vh] bg-[#080808] text-white flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-32 pb-24 font-display">
      
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-16">
        
        {/* Left Side: Headline & Text */}
        <div className="w-full md:w-2/3">
          <div className="overflow-hidden mb-6">
            <h1 ref={headlineRef} className="font-display2 uppercase text-[5rem] md:text-[8rem] lg:text-[10rem] leading-[0.8] tracking-tight">
              LET&apos;S <br/> <span className="text-[#ff4D00]">TALK.</span>
            </h1>
          </div>
          <div ref={textRef}>
            <p className="text-white/60 text-lg md:text-2xl max-w-lg leading-relaxed mb-10">
              Always open to discussing product design work, new opportunities, or just having a chat.
            </p>
            <Magnetic>
              <Link
                href="mailto:thepiyushsirolia@gmail.com"
                className="group relative inline-flex items-center gap-6 overflow-hidden rounded-full bg-white text-[#080808] px-8 py-4 font-bold uppercase tracking-widest text-sm transition-transform duration-300 hover:scale-105"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                  Send an Email
                </span>
                <span className="relative z-10 grid place-items-center w-8 h-8 rounded-full bg-[#080808] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#080808]">
                  ↗
                </span>
                {/* Fill effect on hover */}
                <div className="absolute inset-0 bg-[#ff4D00] scale-x-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" />
              </Link>
            </Magnetic>
          </div>
        </div>

        {/* Right Side: Social Links Grid */}
        <div className="w-full md:w-1/3 flex flex-col gap-8 border-l border-white/10 pl-0 md:pl-12 pt-8 md:pt-0">
          <h3 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-2">
            Socials
          </h3>
          <ul className="flex flex-col gap-6">
            {socials.map((social, idx) => (
              <li
                key={social.name}
                ref={(el) => (linksRefs.current[idx] = el)}
              >
                <Magnetic>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between text-2xl md:text-3xl font-display uppercase tracking-wider text-white/80 hover:text-white transition-colors duration-300"
                  >
                    <span className="relative overflow-hidden">
                      {social.name}
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ff4D00] origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100 group-hover:origin-left" />
                    </span>
                    <span className="text-[#ff4D00] opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                      ↗
                    </span>
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>
        
      </div>
    </div>
  );
};

export default ContactPage;
