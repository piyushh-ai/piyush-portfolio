"use client";
import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../common/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const ProjectDetail = ({ project }) => {
  const containerRef = useRef(null);
  const heroImgRef = useRef(null);
  const contentRefs = useRef([]);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Parallax
      gsap.to(heroImgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Content Staggered Fade In
      contentRefs.current.forEach((el, index) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            },
          }
        );
      });

      // CTA Parallax
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top 95%",
              end: "top 60%",
              scrub: 1,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  if (!project) return null;

  return (
    <div ref={containerRef} className="w-full bg-[#E5E5E3] text-[#111111] min-h-screen font-display">
      {/* Hero Section */}
      <div className="relative w-full h-screen overflow-hidden flex items-end pb-24 px-6 md:px-12 lg:px-20">
        <div className="absolute inset-0 z-0">
          <div ref={heroImgRef} className="relative w-full h-[120%] -top-[10%]">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover opacity-80"
            />
          </div>
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#E5E5E3] via-[#E5E5E3]/60 to-transparent z-10" />
        </div>

        <div className="relative z-20 w-full max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/projects" className="text-[#111111]/60 hover:text-[#111111] transition-colors duration-300 uppercase tracking-widest text-xs flex items-center gap-2">
              <span>←</span>
              <span>Back to Projects</span>
            </Link>
          </div>
          <h1 className="font-display2 uppercase text-[4rem] md:text-[6rem] lg:text-[8rem] leading-[0.85] tracking-tight mb-8">
            {project.name}
          </h1>
          <p className="text-[#111111]/80 text-xl md:text-2xl max-w-2xl leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {/* Case Study Content */}
      <div className="w-full max-w-5xl mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column - Details */}
          <div className="w-full lg:w-2/3 flex flex-col gap-12">
            <div>
              <h2 ref={(el) => (contentRefs.current[0] = el)} className="font-display2 uppercase text-3xl md:text-4xl mb-8 text-[#ff4D00]">
                The Case Study
              </h2>
              <div className="space-y-6 text-[#111111]/70 text-lg md:text-xl leading-relaxed">
                {project.detailDescription.map((desc, idx) => (
                  <p key={idx} ref={(el) => (contentRefs.current[idx + 1] = el)}>
                    {desc}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Meta */}
          <div className="w-full lg:w-1/3 flex flex-col gap-12">
            <div ref={(el) => (contentRefs.current[100] = el)}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#111111]/50 mb-4">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs uppercase tracking-[0.2em] border border-[#111111]/10 text-[#111111]/80 px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div ref={(el) => (contentRefs.current[101] = el)} className="flex flex-col gap-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#111111]/50 mb-2">
                Links
              </h3>
              {project.live && (
                <Magnetic>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-[#111111]/20 hover:border-[#ff4D00] hover:bg-[#ff4D00] hover:text-white transition-all duration-300 px-6 py-4 rounded-xl text-xs uppercase tracking-widest"
                  >
                    <span>Visit Live Site</span>
                    <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                  </a>
                </Magnetic>
              )}
              {project.github && (
                <Magnetic>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-[#111111]/20 hover:border-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-300 px-6 py-4 rounded-xl text-xs uppercase tracking-widest"
                  >
                    <span>View Source Code</span>
                    <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                  </a>
                </Magnetic>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom CTA / Next Project placeholder */}
      <div className="w-full border-t border-[#111111]/10 py-32 flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div ref={ctaRef} className="flex flex-col items-center">
          <h2 className="font-display2 uppercase text-5xl md:text-7xl mb-12">
            Ready for more?
          </h2>
          <Magnetic>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-4 bg-[#111111] text-white hover:bg-[#ff4D00] transition-colors duration-300 px-10 py-5 rounded-full text-sm uppercase tracking-[0.2em]"
            >
              <span>Back to all projects</span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
