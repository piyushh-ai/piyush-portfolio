"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef, useState } from "react";
import { useLoader } from "@/context/LoaderContext";

const StartingLoader = () => {
  const [percent, setPercent] = useState(0);
  const containerRef = useRef(null);
  const stripsRef = useRef(null);
  const contentRef = useRef(null);
  const { setLoaderDone } = useLoader();

  useGSAP(() => {
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(timer);

          // Stairs-style exit: 5 strips slide up with stagger
          const tl = gsap.timeline({
            onComplete: () => setLoaderDone(true),
          });

          // Strips + content all slide up together
          tl.to(".loader-strip", {
            y: "-100%",
            duration: 0.7,
            ease: "power2.inOut",
            backgroundColor: "#ff4D00",
            stagger: {
              amount: 0.35,
              from: "start",
            },
          });
          tl.to(
            contentRef.current,
            {
              y: "-100%",
              duration: 0.7,
              ease: "power2.inOut",
            },
            "<", // same time as strips start
          );

          return 100;
        }
        return prev + 1;
      });
    }, 10);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[999] pointer-events-none"
    >
      {/* 5 vertical strips that make up the loader background */}
      <div ref={stripsRef} className="absolute inset-0 z-0 flex">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="loader-strip h-full w-1/5 bg-[#000000]" />
        ))}
      </div>

      {/* Loader content on top of strips */}
      <div
        ref={contentRef}
        className="absolute inset-0 z-10 h-full flex flex-col"
      >
        {/* SVG centered in full screen — responsive via viewBox + w-full */}
        <div className="flex justify-center items-center h-full w-full px-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1000 1000"
            className="w-full max-w-[min(90vw,90vh)] h-auto"
          >
            <defs>
              <linearGradient
                id="text-fill"
                x1="0"
                y1="1"
                x2="0"
                y2="0"
                gradientUnits="objectBoundingBox"
              >
                <stop offset={percent / 100} stopColor="#ff4D00" />
                <stop offset={percent / 100} stopColor="#85858554" />
                <stop offset="1" stopColor="#85858554" />
              </linearGradient>
            </defs>

            <text
              x="500"
              y="600"
              textAnchor="middle"
              fill="url(#text-fill)"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="360"
              fontWeight="900"
              letterSpacing="-35"
            >
              PS
            </text>
          </svg>
        </div>

        {/* Bottom text — absolute at bottom, responsive */}
        <div className="absolute bottom-0 w-full flex items-center justify-between px-5 py-6 md:px-15 md:py-10 text-white">
          <div className="left opacity-40 flex items-center gap-2 max-w-[50%]">
            <div className="h-1 w-1 shrink-0 rounded-2xl bg-[#ff4D00]"></div>
            <h1 className="font-display text-xs md:text-base truncate">
              Piyush Siroliya - Portfolio &apos;26
            </h1>
          </div>
          <div className="right flex items-end gap-1">
            <h1 className="font-display text-5xl md:text-9xl font-bold leading-none">{percent}</h1>
            <span className="text-3xl md:text-6xl text-[#ff4D00] font-bold leading-none mb-1">%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartingLoader;
