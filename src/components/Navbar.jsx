"use client";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import TextReveal from "./TextReveal";
import Magnetic from "./common/Magnetic";
import gsap from "gsap";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const overlayRef = useRef(null);
  const menuLinksRef = useRef([]);

  // Auto-close menu on route change (back button, link clicks, etc.)
  // Use cleanup (runs before next effect) so the reset is tied to the
  // *previous* pathname leaving, avoiding a cascading render on the same frame.
  useEffect(() => {
    return () => {
      setMenuOpen(false);
    };
  }, [pathname]);

  // Hide/show navbar on scroll
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // GSAP menu animation — fresh every time, no stale timeline
  useEffect(() => {
    const overlay = overlayRef.current;
    const links = menuLinksRef.current.filter(Boolean);
    if (!overlay) return;

    // Kill any running tweens for a clean slate
    gsap.killTweensOf(overlay);
    gsap.killTweensOf(links);

    if (menuOpen) {
      // Open: reset clipPath then wipe in + stagger links
      gsap.set(overlay, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      });
      const tl = gsap.timeline();
      tl.to(overlay, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 0.6,
        ease: "power4.inOut",
      }).fromTo(
        links,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.07,
          ease: "power3.out",
        },
        "-=0.2",
      );
    } else {
      // Close: fade links out, then wipe overlay up
      const tl = gsap.timeline();
      if (links.length > 0) {
        tl.to(links, {
          opacity: 0,
          y: -20,
          duration: 0.2,
          stagger: 0.03,
          ease: "power2.in",
        });
      }
      tl.to(
        overlay,
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 0.5,
          ease: "power4.inOut",
        },
        links.length > 0 ? "-=0.1" : 0,
      );
    }
  }, [menuOpen]);

  return (
    <>
      {/* ── Navbar bar ── */}
      <div
        className={`w-full text-white flex items-center justify-between py-6 px-6 md:py-8 md:px-10 font-display sticky top-2 z-50 transition-transform duration-500 ease-in-out ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Logo */}
        <div className="name">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <h1 className="uppercase text-2xl md:text-4xl font-bold tracking-wider leading-none">
              Piyush Sirolia
            </h1>
            <h1 className="uppercase text-xl md:text-3xl tracking-widest opacity-50 font-display3">
              Folio &apos;26
            </h1>
          </Link>
        </div>

        {/* Desktop links */}
        <div className="nav-links hidden md:flex gap-10 items-center justify-end border-b-[1px] border-[#ff4D00] pb-5 w-[35%]">
          {NAV_LINKS.map(({ href, label }) => (
            <Magnetic key={href}>
              <Link
                href={href}
                className="p-3 font-extrabold uppercase text-2xl tracking-wide block"
              >
                <TextReveal>{label}</TextReveal>
              </Link>
            </Magnetic>
          ))}
          <Magnetic>
            <Link
              href="/resume/piyush_cv_final.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="uppercase text-2xl border border-white py-2 px-5 bg-[#ff4D00] tracking-tight font-display2 block"
            >
              <TextReveal hoverColor="text-black">Resume</TextReveal>
            </Link>
          </Magnetic>
        </div>

        {/* Hamburger button — mobile only */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-[6px] w-10 h-10 z-[60] relative"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-[2px] bg-white transition-all duration-300 ease-in-out origin-center ${
              menuOpen ? "w-6 rotate-45 translate-y-[8px]" : "w-6"
            }`}
          />
          <span
            className={`block h-[2px] bg-white transition-all duration-300 ease-in-out ${
              menuOpen ? "w-0 opacity-0" : "w-4 opacity-100"
            }`}
          />
          <span
            className={`block h-[2px] bg-white transition-all duration-300 ease-in-out origin-center ${
              menuOpen ? "w-6 -rotate-45 -translate-y-[8px]" : "w-6"
            }`}
          />
        </button>
      </div>

      {/* ── Fullscreen mobile overlay ── */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-40 bg-black flex flex-col justify-center items-start px-8 md:hidden"
        style={{
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        }}
      >
        {/* Nav links */}
        <nav className="flex flex-col gap-6 w-full">
          {NAV_LINKS.map(({ href, label }, i) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              ref={(el) => (menuLinksRef.current[i] = el)}
              className="uppercase font-bold tracking-wider text-white border-b border-white/20 pb-4 flex items-center justify-between group"
              style={{ fontSize: "clamp(2rem, 10vw, 3.5rem)" }}
            >
              <span>{label}</span>
              <span className="text-2xl opacity-30 group-hover:opacity-100 transition-opacity"></span>
            </Link>
          ))}

          {/* Resume CTA */}
          <Link
            href="/resume/piyush_cv_final.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            ref={(el) => (menuLinksRef.current[NAV_LINKS.length] = el)}
            className="mt-4 uppercase font-bold tracking-tight text-black bg-[#ff4D00] py-4 px-8 text-center self-start"
            style={{ fontSize: "clamp(1.2rem, 5vw, 1.8rem)" }}
          >
            Resume
          </Link>
        </nav>

        {/* Bottom social hint */}
        <p
          ref={(el) => (menuLinksRef.current[NAV_LINKS.length + 1] = el)}
          className="absolute bottom-10 left-8 text-white/30 uppercase tracking-widest text-xs"
        >
          © Piyush Sirolia 2026
        </p>
      </div>
    </>
  );
};

export default Navbar;
