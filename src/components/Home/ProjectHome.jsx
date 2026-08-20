"use client";
import { projects } from "@/data/projects";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../common/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const ProjectHome = () => {
  const displayedProjects = projects.slice(0, 4);
  const [activeProject, setActiveProject] = useState(0);
  const imageRefs = useRef([]);
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const eyebrowRef = useRef(null);
  const listRef = useRef(null);
  const imageContainerRef = useRef(null);
  const lineRefs = useRef([]);

  // Section entrance animation on scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        },
      );
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 60, skewY: 3 },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 1,
          ease: "power4.out",
          delay: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        },
      );
      lineRefs.current.forEach((line) => {
        if (!line) return;
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: "power4.inOut",
            delay: 0.3,
            scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
          },
        );
      });
      gsap.fromTo(
        listRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          delay: 0.4,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Image transition animation
  useEffect(() => {
    const el = imageRefs.current[activeProject];
    if (!el) return;

    imageRefs.current.forEach((img, i) => {
      if (i !== activeProject && img) {
        gsap.to(img, {
          opacity: 0,
          scale: 1.06,
          duration: 0.4,
          ease: "power2.in",
        });
      }
    });

    gsap.fromTo(
      el,
      { opacity: 0, scale: 1.1, filter: "blur(16px)" },
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power4.out",
      },
    );
  }, [activeProject]);

  const handleMouseEnter = (idx) => setActiveProject(idx);
  const handleMouseLeave = () => {}; // keep last hovered image shown

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#080808] overflow-hidden py-24 md:py-32 px-6 md:px-12 lg:px-20 font-display"
    >
      {/* Ambient glows */}
      <div
        className="absolute top-0 right-0 w-[70%] h-[60%] pointer-events-none"
        // style={{
        //   background:
        //     "radial-gradient(ellipse at top right, rgba(255,77,0,0.07) 0%, transparent 65%)",
        //   filter: "blur(80px)",
        // }}
      />
      <div
        className="absolute bottom-0 left-0 w-[50%] h-[50%] pointer-events-none"
        // style={{
        //   background:
        //     "radial-gradient(ellipse at bottom left, rgba(255,77,0,0.05) 0%, transparent 65%)",
        //   filter: "blur(80px)",
        // }}
      />

      {/* Top divider */}
      <div
        ref={(el) => (lineRefs.current[0] = el)}
        className="w-full h-px bg-white/10 mb-12 origin-left"
      />

      {/* Eyebrow */}
      <div
        ref={eyebrowRef}
        className="flex items-center justify-between mb-14 md:mb-20"
      >
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff4D00] animate-pulse" />
          <p className="uppercase tracking-[0.35em] text-[10px] md:text-xs text-white/50">
            Selected Work
          </p>
        </div>
        <Link
          href="/projects"
          className="group hidden md:flex items-center gap-2 text-white/40 hover:text-white transition-colors duration-300 text-xs uppercase tracking-[0.2em]"
        >
          <span>View all projects</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>

      {/* Main layout */}
      <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-16 lg:gap-0">
        {/* LEFT — sticky image card */}
        <div className="lg:w-[40%] lg:sticky lg:top-32 self-start hidden lg:block">
          {/* Section heading above the card */}
          <h2
            ref={headingRef}
            className="font-display2 uppercase text-white leading-[0.88] tracking-wider mb-8"
            style={{ fontSize: "clamp(2.2rem, 5vw, 5rem)" }}
          >
            MY <span className="text-[#ff4D00]">PRO-</span>JECTS.
          </h2>

          {/* The always-visible image card */}
          <div
            ref={imageContainerRef}
            className="relative w-full rounded-3xl overflow-hidden"
            style={{
              height: "520px",
              boxShadow:
                "0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)",
            }}
          >
            {/* All images stacked, only active one visible */}
            {displayedProjects.map((project, idx) => (
              <img
                key={project.id}
                ref={(el) => (imageRefs.current[idx] = el)}
                src={project.image}
                alt={project.name}
                className={`absolute inset-0 w-full h-full object-cover ${
                  idx === 0 ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}

            {/* Gradient overlay — dark at bottom */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
              }}
            />

            {/* Corner accent */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff4D00] animate-pulse" />
              <span className="text-[9px] uppercase tracking-[0.3em] text-white/50">
                Project
              </span>
            </div>

            {/* Project info overlay at bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              {/* Project number */}
              <p className="font-mono text-[10px] tracking-[0.35em] text-[#ff4D00] mb-2">
                {activeProject !== null ? `0${activeProject + 1}` : "01"} / 0
                {displayedProjects.length}
              </p>
              {/* Project name */}
              <h3 className="font-display2 uppercase text-white text-3xl leading-tight tracking-tight mb-3">
                {displayedProjects[activeProject ?? 0]?.name}
              </h3>
              {/* Tags row */}
              <div className="flex flex-wrap gap-2 mb-4">
                {displayedProjects[activeProject ?? 0]?.tags
                  .slice(0, 4)
                  .map((tag) => (
                    <span
                      key={tag}
                      className="text-[8px] uppercase tracking-[0.2em] text-white/60 border border-white/20 px-2 py-0.5 rounded-full backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
              </div>
              {/* View detail CTA */}
              <Magnetic
                href={`/projects/${displayedProjects[activeProject ?? 0]?.id}`}
              >
                <Link
                  href={`/projects/${displayedProjects[activeProject ?? 0]?.id}`}
                  className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-300 text-xs uppercase tracking-[0.2em] group p-3"
                >
                  <span>View details</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Description below card */}
          <p className="mt-5 text-white/30 text-xs leading-relaxed">
            A selection of things I&apos;ve designed, built, and shipped.
          </p>
        </div>

        {/* RIGHT — Project list */}
        <div ref={listRef} className="lg:w-[58%]">
          {/* Mobile heading (left panel is hidden on mobile) */}
          <h2
            ref={headingRef}
            className="lg:hidden font-display2 uppercase text-white leading-[0.88] tracking-wider mb-10"
            style={{ fontSize: "clamp(2.5rem, 10vw, 5rem)" }}
          >
            MY <span className="text-[#ff4D00]">PRO-</span>JECTS.
          </h2>
          <ul className="flex flex-col divide-y divide-white/[0.06]">
            {displayedProjects.map((project, idx) => (
              <li
                key={project.id}
                onMouseEnter={() => handleMouseEnter(idx)}
                onMouseLeave={handleMouseLeave}
                className="group relative"
              >
                {/* All projects route to detail page */}
                <Link href={`/projects/${project.id}`}>
                  <div className="flex items-center justify-between py-8 md:py-10">
                    {/* Number + Name */}
                    <div className="flex items-baseline gap-6 md:gap-10">
                      <span
                        className={`font-mono text-[10px] md:text-xs tracking-[0.3em] transition-colors duration-300 ${
                          activeProject === idx ? "text-white" : "text-white/20"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <h3
                        className={`font-display2 uppercase leading-none tracking-tight transition-all duration-500 ${
                          activeProject === idx
                            ? "text-white"
                            : "text-white/40 group-hover:text-white/70"
                        }`}
                        style={{ fontSize: "clamp(1.8rem, 5vw, 4rem)" }}
                      >
                        {project.name}
                      </h3>
                    </div>

                    {/* Tags + Arrow */}
                    <div className="flex items-center gap-4 md:gap-8">
                      <div
                        className={`hidden md:flex flex-wrap gap-2 max-w-[220px] justify-end transition-all duration-500 ${
                          activeProject === idx ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] uppercase tracking-[0.2em] text-white/50 border border-white/10 px-2.5 py-1 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span
                        className={`text-xl md:text-2xl transition-all duration-500 ${
                          activeProject === idx
                            ? "text-white -translate-y-1"
                            : "text-white/20 group-hover:text-white/40"
                        }`}
                      >
                        ↗
                      </span>
                    </div>
                  </div>

                  {/* Hover underline */}
                  <div
                    className={`absolute bottom-0 left-0 h-px bg-white transition-all duration-500 ease-out ${
                      activeProject === idx
                        ? "w-full opacity-100"
                        : "w-0 opacity-0"
                    }`}
                  />
                </Link>

                {/* Mobile inline image */}
                <div
                  className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
                    activeProject === idx
                      ? "max-h-60 mb-4 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-52 object-cover rounded-xl"
                  />
                </div>
              </li>
            ))}
          </ul>

          {/* Mobile CTA */}
          <div className="mt-10 flex md:hidden">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 border border-white/20 text-white/60 px-6 py-3 text-xs uppercase tracking-[0.2em] hover:border-white hover:text-white transition-all duration-300"
            >
              <span>View all projects</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div
        ref={(el) => (lineRefs.current[1] = el)}
        className="w-full h-px bg-white/10 mt-20 origin-left"
      />
    </section>
  );
};

export default ProjectHome;
