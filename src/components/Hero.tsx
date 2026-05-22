import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

interface HeroProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onOpenResumeModal: () => void;
}

export default function Hero({ activeSection, setActiveSection, onOpenResumeModal }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["Creative", "Fullstack", "Founder", "Scholar"];

  // Roles cycling timer
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Scroll tracking for Navbar background density
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      // Simple active section detection for highlighting nav links
      const sections = ["home", "work", "journal", "explorations", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setActiveSection]);

  // HLS Video Integration
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const hlsUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls({ maxMaxBufferLength: 10 });
      hls.loadSource(hlsUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(e => console.log("HLS AutoPlay blocked:", e));
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = hlsUrl;
      video.play().catch(e => console.log("Native HLS AutoPlay blocked:", e));
    }
  }, []);

  // GSAP Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(".name-reveal", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.1,
      });

      tl.to(".blur-in", {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 1.0,
        stagger: 0.1,
      }, "-=1.0");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const smoothScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-bg"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 z-0 opacity-40 pointer-events-none"
      />

      {/* Dark / Atmospheric Overlays */}
      <div className="absolute inset-0 bg-black/35 z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent z-[2]" />

      {/* Floating Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
        <div
          className={`inline-flex items-center rounded-full border border-white/10 bg-surface/85 backdrop-blur-md px-2.5 py-2 transition-all duration-350 ${
            scrollY > 100 ? "shadow-lg shadow-black/25 bg-surface/95 border-white/15 scale-[0.98]" : ""
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => smoothScrollTo("home")}
            className="group relative flex items-center justify-center w-9 h-9 nav-logo cursor-pointer focus:outline-none"
            aria-label="Home"
          >
            {/* Spinning/Animating Ring Border */}
            <div className="absolute inset-0 rounded-full p-[1px] accent-gradient transition-transform duration-500 group-hover:rotate-180" />
            
            {/* Inner Content */}
            <div className="w-[34px] h-[34px] rounded-full bg-bg flex items-center justify-center transition-transform duration-300 group-hover:scale-[0.9]">
              <span className="font-display italic text-[13px] text-text-primary pl-0.5 tracking-tight">JA</span>
            </div>
          </button>

          {/* Divider */}
          <div className="hidden sm:block w-[1px] h-5 bg-stroke mx-2" />

          {/* Links */}
          <div className="flex items-center gap-1 sm:gap-2">
            {[
              { label: "Home", target: "home" },
              { label: "Work", target: "work" },
            ].map((link) => {
              const isActive = activeSection === link.target;
              return (
                <button
                  key={link.target}
                  onClick={() => smoothScrollTo(link.target)}
                  className={`text-xs sm:text-sm rounded-full px-3.5 py-1.5 transition-all cursor-pointer focus:outline-none ${
                    isActive
                      ? "text-text-primary bg-stroke/70 font-medium"
                      : "text-muted hover:text-text-primary hover:bg-stroke/40"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {/* Resume Action */}
            <button
              onClick={onOpenResumeModal}
              className="text-xs sm:text-sm rounded-full px-3.5 py-1.5 transition-all text-muted hover:text-text-primary hover:bg-stroke/40 cursor-pointer focus:outline-none"
            >
              Resume
            </button>
          </div>

          <div className="w-[1px] h-5 bg-stroke mx-2" />

          {/* Say Hi Button */}
          <button
            onClick={() => smoothScrollTo("contact")}
            className="relative group flex items-center justify-center text-xs sm:text-sm rounded-full pl-3.5 pr-2.5 py-1.5 font-medium transition-all focus:outline-none cursor-pointer"
          >
            {/* Animated Ring Border behind but on hover only */}
            <span className="absolute inset-0 rounded-full transition-all duration-300 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 p-[1.5px] accent-gradient -z-10" />
            <span className="absolute inset-[1px] rounded-full bg-surface group-hover:bg-bg transition-colors" />

            <span className="relative z-10 text-text-primary flex items-center gap-1">
              Say hi <span className="text-xs text-muted font-mono transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </span>
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-[3] text-center max-w-4xl px-6 flex flex-col items-center">
        {/* Eyebrow */}
        <p className="text-xs text-muted uppercase tracking-[0.3em] mb-8 blur-in font-semibold">
          COLLECTION '26
        </p>

        {/* Name */}
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6 name-reveal font-normal select-none">
          Michael Smith
        </h1>

        {/* Role line */}
        <div className="text-lg md:text-2xl text-text-primary/70 mb-6 font-light h-10 flex items-center justify-center">
          <span>A&nbsp;</span>
          <div className="inline-block relative min-w-[100px] text-left">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 8, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(2px)" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="font-display italic text-text-primary font-normal text-xl md:text-3xl"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          <span>&nbsp;lives in Chicago.</span>
        </div>

        {/* Description */}
        <p className="text-sm md:text-base text-muted max-w-md mb-12 font-normal leading-relaxed blur-in">
          Designing seamless digital interactions by focusing on the unique nuances which bring systems to life.
        </p>

        {/* CTA Buttons */}
        <div className="inline-flex gap-4 blur-in">
          <button
            onClick={() => smoothScrollTo("work")}
            className="group relative rounded-full text-sm font-medium px-7 py-3 bg-text-primary text-bg transition-all hover:scale-105 hover:bg-bg hover:text-text-primary focus:outline-none cursor-pointer"
          >
            {/* Invisible border gradient that lights up on hover */}
            <span className="absolute inset-0 rounded-full transition-opacity duration-300 opacity-0 group-hover:opacity-100 p-[1.5px] accent-gradient -z-10" />
            See Works
          </button>
          
          <button
            onClick={() => smoothScrollTo("contact")}
            className="group relative rounded-full text-sm font-medium px-7 py-3 border border-stroke bg-bg text-text-primary transition-all hover:scale-105 hover:border-transparent focus:outline-none cursor-pointer"
          >
            <span className="absolute inset-0 rounded-full transition-opacity duration-300 opacity-0 group-hover:opacity-100 p-[1.5px] accent-gradient -z-10" />
            <span className="absolute inset-[1px] rounded-full bg-bg group-hover:block hidden" />
            <span className="relative z-10 flex items-center gap-1.5">
              Reach out <span className="text-muted group-hover:text-text-primary">→</span>
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2 select-none">
        <span className="text-[10px] text-muted font-medium tracking-[0.25em]">SCROLL</span>
        <div className="w-[1px] h-10 bg-stroke/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-b from-[#89AACC] to-[#4E85BF] animate-scroll-down rounded-full shadow-[0_0_6px_rgba(137,170,204,0.7)]" />
        </div>
      </div>
    </section>
  );
}
