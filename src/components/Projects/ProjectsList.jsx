"use client";
import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";
import Magnetic from "../common/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const ProjectsList = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const leftImageRef = useRef(null);
  const rightSectionsRefs = useRef([]);
  const headlineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power4.out", delay: 0.2 }
      );

      // ScrollTrigger for active project detection
      rightSectionsRefs.current.forEach((section, index) => {
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-[#E5E5E3] text-[#111111] min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 font-display">
      <div className="max-w-7xl mx-auto">
        <h1 ref={headlineRef} className="font-display2 uppercase text-[4rem] md:text-[6rem] lg:text-[8rem] leading-[0.85] tracking-tight mb-24 md:mb-32">
          SELECTED <br className="hidden md:block"/> <span className="text-[#ff4D00]">PROJECTS.</span>
        </h1>

        <div className="relative flex flex-col lg:flex-row items-start gap-12 lg:gap-24">
          {/* Left Side Sticky Image */}
          <div className="w-full lg:w-[45%] lg:sticky lg:top-32 h-[50vh] lg:h-[70vh] rounded-[2rem] overflow-hidden hidden lg:block border border-[#111111]/10 shadow-[0_30px_60px_rgba(0,0,0,0.05)]">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                  activeIndex === idx ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-[#E5E5E3]/10 pointer-events-none transition-opacity duration-700" />
              </div>
            ))}
          </div>

          {/* Right Side Scrolling Content */}
          <div className="w-full lg:w-[55%] flex flex-col gap-[15vh] lg:gap-[30vh] pb-[10vh]">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => (rightSectionsRefs.current[idx] = el)}
                className="flex flex-col justify-center min-h-[50vh]"
              >
                {/* Mobile Image */}
                <div className="lg:hidden w-full h-[40vh] relative rounded-2xl overflow-hidden mb-8 border border-[#111111]/10 shadow-sm">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-transparent" />
                </div>
                
                <div className="flex items-center gap-4 mb-8">
                  <span className="font-mono text-[#ff4D00] text-sm tracking-widest">
                    0{idx + 1}
                  </span>
                  <div className="h-px bg-[#111111]/20 flex-1 origin-left" />
                </div>
                
                <h2 className="font-display2 uppercase text-4xl md:text-5xl lg:text-7xl mb-8 leading-none tracking-tight">
                  {project.name}
                </h2>
                
                <p className="text-[#111111]/70 text-base md:text-xl leading-relaxed mb-10 max-w-xl">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-12">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#111111]/60 border border-[#111111]/10 px-4 py-2 rounded-full backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Magnetic>
                  <Link
                    href={`/projects/${project.id}`}
                    className="group inline-flex items-center gap-3 border border-[#111111]/20 text-[#111111] hover:text-white hover:border-[#ff4D00] hover:bg-[#ff4D00] transition-all duration-300 px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] w-max"
                  >
                    <span>Read Case Study</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </Magnetic>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsList;
