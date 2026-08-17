"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, SplitText);

const TextReveal = ({ children, hoverColor = "text-[#ff4D00]" }) => {
  const containerRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const tlRef = useRef(null);

  useGSAP(
    () => {
      const split1 = new SplitText(text1Ref.current, { type: "chars" });
      const split2 = new SplitText(text2Ref.current, { type: "chars" });

      // Start 2nd copy fully hidden below
      gsap.set(split2.chars, { yPercent: 100 });

      tlRef.current = gsap.timeline({ paused: true });

      tlRef.current
        .to(split1.chars, {
          yPercent: -100,
          duration: 0.35,
          ease: "power2.inOut",
          stagger: 0.02,
        })
        .to(
          split2.chars,
          {
            yPercent: 0,
            duration: 0.35,
            ease: "power2.inOut",
            stagger: 0.02,
          },
          "<" // Animate at the exact same time
        );

      return () => {
        split1.revert();
        split2.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden flex items-center justify-center cursor-pointer"
      onMouseEnter={() => tlRef.current?.play()}
      onMouseLeave={() => tlRef.current?.reverse()}
    >
      <span ref={text1Ref} className="block leading-none">
        {children}
      </span>
      <span
        ref={text2Ref}
        className={`absolute flex items-center justify-center inset-0 leading-none ${hoverColor}`}
      >
        {children}
      </span>
    </div>
  );
};

export default TextReveal;
