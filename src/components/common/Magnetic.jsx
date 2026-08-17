"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Magnetic({
  children,
  intensity = 0.35,
  maxOffset = 40,
}) {
  const magnetic = useRef(null);

  useEffect(() => {
    const node = magnetic.current;
    if (!node) return;

    // Magnetic pull only makes sense with a real cursor — skip on touch/coarse pointers
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const clamp = gsap.utils.clamp(-maxOffset, maxOffset);

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = node.getBoundingClientRect();

      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const x = clamp((clientX - centerX) * intensity);
      const y = clamp((clientY - centerY) * intensity);

      // Smooth catch-up while the cursor is inside — NOT elastic, that's what
      // was making it feel wobbly instead of premium
      gsap.to(node, {
        x,
        y,
        scale: 1.04,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const handleMouseLeave = () => {
      // Elastic snap-back happens only once, on release — this is where the
      // "premium magnetic" feel actually comes from
      gsap.to(node, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 1.1,
        ease: "elastic.out(1, 0.4)",
        overwrite: "auto",
      });
    };

    node.addEventListener("mousemove", handleMouseMove);
    node.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      node.removeEventListener("mousemove", handleMouseMove);
      node.removeEventListener("mouseleave", handleMouseLeave);
      gsap.killTweensOf(node);
    };
  }, [intensity, maxOffset]);

  // Clone the child to attach the ref
  return React.cloneElement(children, { ref: magnetic });
}
