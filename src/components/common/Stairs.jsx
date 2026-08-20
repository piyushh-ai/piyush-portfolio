"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useLoader } from "@/context/LoaderContext";

const Stairs = (props) => {
  const currentPath = usePathname();
  const { loaderDone } = useLoader();

  const stairParentRef = useRef(null);
  const pageRef = useRef(null);

  useGSAP(
    function () {
      // Skip stairs animation on initial page load — loader handles that
      if (!loaderDone) return;

      const tl = gsap.timeline();
      tl.to(stairParentRef.current, {
        display: "block",
      });
      tl.from(".stair", {
        height: 0,
        stagger: {
          amount: -0.2,
        },
      });
      tl.to(".stair", {
        y: "100%",
        stagger: {
          amount: -0.25,
        },
      });
      tl.to(stairParentRef.current, {
        display: "none",
      });
      tl.to(".stair", {
        y: "0%",
      });

      gsap.from(pageRef.current, {
        opacity: 0,
        delay: 1.3,
        onComplete: () => {
          // Force GSAP to recalculate pin positions after the transition ends
          import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
            ScrollTrigger.refresh();
          });
        }
      });
    },
    [currentPath],
  );

  return (
    <div>
      <div ref={stairParentRef} className="hidden h-screen w-full fixed z-20 top-0">
        <div className="h-full w-full flex">
          <div className="stair h-full w-1/5 bg-[#ff4D00]"></div>
          <div className="stair h-full w-1/5 bg-[#ff4D00]"></div>
          <div className="stair h-full w-1/5 bg-[#ff4D00]"></div>
          <div className="stair h-full w-1/5 bg-[#ff4D00]"></div>
          <div className="stair h-full w-1/5 bg-[#ff4D00]"></div>
        </div>
      </div>
      <div ref={pageRef}>{props.children}</div>
    </div>
  );
};

export default Stairs;
