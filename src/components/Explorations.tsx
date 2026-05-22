import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExplorationItem } from "../types";
import { Dribbble, ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Explorations() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const [lightboxItem, setLightboxItem] = useState<{ item: ExplorationItem; index: number } | null>(null);

  const items: ExplorationItem[] = [
    {
      id: "liquid-flow",
      title: "Liquid Flow Study",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "brutalist-concrete",
      title: "Brutalist Concrete Grids",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "light-refractions",
      title: "Dynamic Light Refractions",
      image: "https://images.unsplash.com/photo-1550684847-75bdda21cc95?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "minimal-typography",
      title: "Minimal Typography Poster",
      image: "https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "abstract-fabric",
      title: "Abstract Fabric Textures",
      image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "chromium-sphere",
      title: "Chromium Sphere Render",
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800",
    },
  ];

  useEffect(() => {
    const container = containerRef.current;
    const pinEl = pinRef.current;
    if (!container || !pinEl) return;

    // Center content pinning
    const pinTrigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      pin: pinEl,
      pinSpacing: false,
    });

    // Custom GSAP Scroll Parallax speed offsets on left & right cards
    const bgOffsetTriggerLeft = gsap.utils.toArray(".parallax-left").map((card: any) => {
      return gsap.fromTo(card,
        { y: 110 },
        {
          y: -110,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          }
        }
      );
    });

    const bgOffsetTriggerRight = gsap.utils.toArray(".parallax-right").map((card: any) => {
      return gsap.fromTo(card,
        { y: 40 },
        {
          y: -140,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          }
        }
      );
    });

    return () => {
      pinTrigger.kill();
      bgOffsetTriggerLeft.forEach(t => t.kill());
      bgOffsetTriggerRight.forEach(t => t.kill());
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!lightboxItem) return;
    const nextIdx = (lightboxItem.index - 1 + items.length) % items.length;
    setLightboxItem({ item: items[nextIdx], index: nextIdx });
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!lightboxItem) return;
    const nextIdx = (lightboxItem.index + 1) % items.length;
    setLightboxItem({ item: items[nextIdx], index: nextIdx });
  };

  return (
    <div
      ref={containerRef}
      id="explorations"
      className="relative min-h-[220vh] bg-bg w-full border-t border-stroke/50 pt-20"
    >
      {/* Layer 1: Pinned Center (z-10) with pointer-events-none so we can touch background layer */}
      <div
        ref={pinRef}
        className="absolute inset-0 h-screen w-full flex flex-col items-center justify-center z-10 pointer-events-none px-6 text-center select-none"
      >
        <div className="max-w-md flex flex-col items-center">
          <span className="text-xs text-[#89AACC] uppercase tracking-[0.3em] font-semibold mb-3">
            Explorations
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl text-text-primary tracking-tight font-normal mb-5 leading-none">
            Visual <span className="font-display italic">playground</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted mb-8 leading-relaxed font-light">
            A creative space where I experiment with digital aesthetics, material reflections, geometries, and interactive simulations.
          </p>

          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto inline-flex items-center gap-2 group relative rounded-full text-xs font-semibold uppercase tracking-[0.1em] text-text-primary bg-surface border border-stroke px-6 py-3 transition-all hover:scale-105 select-none focus:outline-none cursor-pointer"
          >
            <span className="absolute inset-x-0 -bottom-px h-[2px] accent-gradient scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            <Dribbble className="w-4 h-4 text-[#ea4c89]" /> Explore Dribbble
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax Columns (z-20) */}
      <div className="relative z-20 w-full max-w-[1240px] mx-auto px-6 grid grid-cols-2 gap-x-8 gap-y-16 sm:gap-x-16 sm:gap-y-36 justify-items-center select-none pt-[15vh]">
        {/* Left column (Items: index 0, 2, 4) */}
        <div className="flex flex-col gap-[15vh] sm:gap-[30vh] w-full items-center">
          {items
            .filter((_, idx) => idx % 2 === 0)
            .map((item, index) => {
              const staticIndex = index * 2;
              // Add slight alternating angles
              const rotates = ["-rotate-3", "rotate-2", "-rotate-[1.5deg]"];
              const hoverRotates = ["hover:rotate-0", "hover:rotate-0", "hover:rotate-0"];
              return (
                <div
                  key={item.id}
                  onClick={() => setLightboxItem({ item, index: staticIndex })}
                  className={`parallax-left group cursor-pointer aspect-square w-full max-w-[280px] sm:max-w-[320px] rounded-[24px] overflow-hidden border border-stroke bg-surface transition-all duration-500 ease-out origin-center ${rotates[index]} ${hoverRotates[index]} hover:scale-102 hover:shadow-2xl shadow-lg relative`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="halftone-overlay opacity-[0.12] absolute inset-0 pointer-events-none" />
                  
                  {/* Absolute subtle shadow vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 pointer-events-none" />

                  {/* Title labels */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
                    <span className="text-[11px] font-mono font-medium text-text-primary/95 ml-1">
                      {item.title}
                    </span>
                    <ZoomIn className="w-3.5 h-3.5 text-muted group-hover:text-text-primary transition-colors" />
                  </div>
                </div>
              );
            })}
        </div>

        {/* Right column (Items: index 1, 3, 5) */}
        <div className="flex flex-col gap-[15vh] sm:gap-[30vh] w-full items-center mt-[10vh] sm:mt-[25vh]">
          {items
            .filter((_, idx) => idx % 2 === 1)
            .map((item, index) => {
              const staticIndex = index * 2 + 1;
              const rotates = ["rotate-[2deg]", "-rotate-[2.5deg]", "rotate-[1.5deg]"];
              const hoverRotates = ["hover:rotate-0", "hover:rotate-0", "hover:rotate-0"];
              return (
                <div
                  key={item.id}
                  onClick={() => setLightboxItem({ item, index: staticIndex })}
                  className={`parallax-right group cursor-pointer aspect-square w-full max-w-[280px] sm:max-w-[320px] rounded-[24px] overflow-hidden border border-stroke bg-surface transition-all duration-500 ease-out origin-center ${rotates[index]} ${hoverRotates[index]} hover:scale-102 hover:shadow-2xl shadow-lg relative`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="halftone-overlay opacity-[0.12] absolute inset-0 pointer-events-none" />
                  
                  {/* Absolute subtle shadow vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 pointer-events-none" />

                  {/* Title labels */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
                    <span className="text-[11px] font-mono font-medium text-text-primary/95 ml-1">
                      {item.title}
                    </span>
                    <ZoomIn className="w-3.5 h-3.5 text-muted group-hover:text-text-primary transition-colors" />
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Lightbox Modal with slide animations */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-10 select-none"
            onClick={() => setLightboxItem(null)}
          >
            {/* Nav Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-10 z-20 w-12 h-12 rounded-full border border-stroke bg-surface bg-opacity-70 text-text-primary flex items-center justify-center hover:bg-opacity-100 hover:scale-110 transition-all cursor-pointer focus:outline-none"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 md:right-10 z-20 w-12 h-12 rounded-full border border-stroke bg-surface bg-opacity-70 text-text-primary flex items-center justify-center hover:bg-opacity-100 hover:scale-110 transition-all cursor-pointer focus:outline-none"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Close Button */}
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full border border-stroke bg-surface bg-opacity-70 text-muted hover:text-text-primary flex items-center justify-center hover:bg-opacity-100 hover:scale-110 transition-all cursor-pointer focus:outline-none"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Inner Content Block */}
            <motion.div
              key={lightboxItem.item.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="max-w-4xl max-h-[80vh] flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative rounded-2xl overflow-hidden border border-stroke/70 shadow-2xl bg-bg max-h-[70vh]">
                <img
                  src={lightboxItem.item.image}
                  alt={lightboxItem.item.title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[70vh] object-contain rounded-2xl"
                />
                <div className="halftone-overlay opacity-[0.06] absolute inset-0 pointer-events-none" />
              </div>

              <div className="text-center">
                <p className="text-sm font-light text-text-primary/95 mt-2">
                  {lightboxItem.item.title}
                </p>
                <p className="text-xs text-muted font-mono mt-0.5 uppercase tracking-widest">
                  Exploration {lightboxItem.index + 1} of {items.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
