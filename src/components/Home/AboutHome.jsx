"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../common/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const AboutHome = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null); // exit fade wrapper
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const badgeRef = useRef(null);
  const gridRef = useRef(null);
  const textRef = useRef(null);
  const dividerRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline — plays once when section enters view
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6 },
      )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.3",
        )
        .fromTo(
          imageWrapRef.current,
          { opacity: 0, y: 50, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 1 },
          "-=0.6",
        )
        .fromTo(
          badgeRef.current,
          { opacity: 0, scale: 0.5, rotate: -30 },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.7,
            ease: "back.out(1.7)",
          },
          "-=0.5",
        )
        .fromTo(
          textRef.current.children,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
          "-=0.8",
        )
        .fromTo(
          dividerRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6 },
          "-=0.3",
        )
        .fromTo(
          statsRef.current.children,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
          "-=0.2",
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.2",
        );

      // ---- Layered parallax (depth) while scrolling through section ----
      const parallaxTrigger = {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      };

      // Background grid — slowest layer, barely moves (feels furthest away)
      gsap.fromTo(
        gridRef.current,
        { yPercent: -4 },
        { yPercent: 4, ease: "none", scrollTrigger: parallaxTrigger },
      );

      // Headline — mid-slow layer
      gsap.fromTo(
        headlineRef.current,
        { yPercent: -8 },
        { yPercent: 8, ease: "none", scrollTrigger: parallaxTrigger },
      );

      // Image — fastest layer (feels closest)
      gsap.fromTo(
        imageRef.current,
        { yPercent: -12 },
        { yPercent: 12, ease: "none", scrollTrigger: parallaxTrigger },
      );

      // Badge — moves opposite direction to image, adds counter-motion depth
      gsap.fromTo(
        badgeRef.current,
        { yPercent: 10 },
        { yPercent: -10, ease: "none", scrollTrigger: parallaxTrigger },
      );

      // Text column — subtle drift, slower than image
      gsap.fromTo(
        textRef.current,
        { yPercent: -5 },
        { yPercent: 5, ease: "none", scrollTrigger: parallaxTrigger },
      );

      // ---- Exit fade: jaise section upar exit hota hai, content dim + shrink hota hai ----
      gsap.fromTo(
        contentRef.current,
        { opacity: 1, scale: 1, filter: "blur(0px)" },
        {
          opacity: 0.12,
          scale: 0.92,
          filter: "blur(2px)",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#E5E5E3] text-[#111111] py-20 lg:py-0 lg:min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 font-display overflow-hidden z-10 shadow-2xl"
    >
      {/* Seam: black section se smooth blend */}
      <div
        className="absolute top-0 left-0 w-full h-32 md:h-48 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, #0B0B0B 0%, rgba(11,11,11,0.6) 35%, rgba(229,229,227,0) 100%)",
        }}
      />

      {/* Signature: faint blueprint grid — "building" motif */}
      <div
        ref={gridRef}
        className="absolute -inset-y-10 inset-x-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#111111 1px, transparent 1px), linear-gradient(90deg, #111111 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Content wrapper — this fades/shrinks on exit, grid + seam stay put */}
      <div ref={contentRef} className="contents">
        {/* Eyebrow */}
        <div
          ref={eyebrowRef}
          className="relative z-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-semibold text-[#111111]/60 mb-8"
        >
          <span className="w-6 h-px bg-[#ff4D00]" />
          About
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-24 max-w-[1400px] mx-auto">
          {/* LEFT COLUMN */}
          <div className="flex-1 flex flex-col">
            {/* Main Headline */}
            <h2
              ref={headlineRef}
              className="font-display2 uppercase leading-[0.88] tracking-tight mb-12 will-change-transform"
              style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)" }}
            >
              BUILDING BEYOND <br />
              <span
                className="text-transparent bg-clip-text"
                style={{ WebkitTextStroke: "1.5px #111111" }}
              >
                THE
              </span>{" "}
              <span className="text-[#ff4D00]">ORDINARY.</span>
            </h2>

            {/* Image + Badge Container */}
            <div
              ref={imageWrapRef}
              className="relative w-full max-w-[400px] self-start group"
            >
              {/* Corner tag */}
              <div className="absolute -top-4 left-4 z-20 bg-[#111111] text-[#E5E5E3] text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1.5">
                N.01 — Dev
              </div>

              <Magnetic>
                <div className="relative aspect-[4/5] md:aspect-auto md:h-[550px] lg:h-[600px] border border-[#111111]/15 overflow-hidden">
                  <div
                    ref={imageRef}
                    className="absolute inset-0 h-[126%] -top-[13%] will-change-transform"
                  >
                    <Image
                      src="/images/piyush.jpeg"
                      alt="Piyush"
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Accent overlay wash on hover */}
                  <div className="absolute inset-0 bg-[#ff4D00] mix-blend-multiply opacity-0 group-hover:opacity-[0.12] transition-opacity duration-700 pointer-events-none" />
                </div>
              </Magnetic>

              {/* Spinning Badge — outline ring, lighter feel */}
              <div
                ref={badgeRef}
                className="absolute -bottom-8 -right-8 w-28 h-28 md:w-32 md:h-32 z-10 will-change-transform"
              >
                <div className="w-full h-full rounded-full border border-[#111111]/20 bg-[#E5E5E3] flex items-center justify-center animate-[spin_12s_linear_infinite]">
                  <svg viewBox="0 0 100 100" className="w-full h-full p-2">
                    <path
                      id="circlePath"
                      d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                      fill="transparent"
                    />
                    <text
                      fill="#111111"
                      className="text-[13px] font-bold tracking-[0.2em] uppercase font-display"
                    >
                      <textPath href="#circlePath" startOffset="0%">
                        • OPEN FOR SELECT PROJECTS •
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="absolute inset-0 m-auto w-3 h-3 rounded-full bg-[#ff4D00]" />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex-1 flex flex-col justify-center lg:pt-16">
            {/* About Text */}
            <div
              ref={textRef}
              className="relative space-y-8 text-base md:text-[1.1rem] leading-relaxed text-[#111111]/80 font-medium max-w-2xl will-change-transform"
            >
              <span className="absolute -left-6 -top-4 text-6xl text-[#ff4D00]/30 font-display2 select-none hidden md:block">
                &quot;
              </span>
              <p>
                <strong className="text-[#111111]">I&apos;m Piyush</strong> a
                Full-Stack Developer and AI enthusiast who loves turning ideas
                into meaningful digital experiences.
              </p>
              <p>
                I build modern web applications using React, Next.js, Node.js,
                MongoDB, and other modern technologies. I&apos;m equally
                interested in creative development, where animation,
                interaction, and design come together to make products feel
                alive.
              </p>
              <p>
                Alongside full-stack development, I explore Generative AI,
                building intelligent features and real-world products that solve
                practical problems.
              </p>
              <p>
                For me, development is more than writing code it&apos;s about{" "}
                <strong className="text-[#111111]">
                  thinking, creating, experimenting, and building things people
                  actually use.
                </strong>
              </p>
            </div>

            {/* Divider */}
            <div
              ref={dividerRef}
              className="w-full h-px bg-[#111111]/20 mt-16 mb-8 origin-left"
            />

            {/* Stats Row */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-px bg-[#111111]/10 mb-12 border border-[#111111]/10"
            >
              {[
                { value: "2+", label: "Years in Dev" },
                { value: "20+", label: "Projects Shipped" },
                { value: "100", label: "% Commitment" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="group relative flex flex-col bg-[#E5E5E3] px-4 py-5 overflow-hidden"
                >
                  <span className="absolute top-0 left-0 w-0 h-[3px] bg-[#ff4D00] group-hover:w-full transition-all duration-500" />
                  <span className="font-display2 text-3xl md:text-4xl lg:text-5xl text-[#111111] mb-2 group-hover:text-[#ff4D00] transition-colors duration-300">
                    {stat.value}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#111111]/50 font-bold">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              ref={ctaRef}
              href="/about"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden border border-[#111111] rounded-full px-6 py-3 w-max text-[10px] uppercase tracking-[0.2em] font-bold text-[#111111] transition-colors duration-300 hover:text-[#E5E5E3]"
            >
              <span className="absolute inset-0 bg-[#111111] -translate-x-[105%] group-hover:translate-x-0 transition-transform duration-400 ease-out" />
              <span className="relative z-10">More About Me</span>
              <span className="relative z-10 text-[#ff4D00] ml-1 group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHome;
