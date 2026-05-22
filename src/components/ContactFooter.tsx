import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import gsap from "gsap";
import { Mail, Twitter, Linkedin, Dribbble, Github, ArrowUp } from "lucide-react";

export default function ContactFooter() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  // HLS Video Flipped Vertically
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const hlsUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls({ maxMaxBufferLength: 10 });
      hls.loadSource(hlsUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(e => console.log("HLS contact video error:", e));
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = hlsUrl;
      video.play().catch(e => console.log("Native contact video error:", e));
    }
  }, []);

  // GSAP Marquee scroll
  useEffect(() => {
    const track = marqueeRef.current;
    if (!track) return;

    const animation = gsap.fromTo(track,
      { xPercent: 0 },
      {
        xPercent: -50,
        duration: 25,
        ease: "none",
        repeat: -1,
      }
    );

    return () => {
      animation.kill();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const marqueeText = "BUILDING THE FUTURE • ";
  const repeatedText = Array(15).fill(marqueeText).join("");

  return (
    <section
      id="contact"
      className="relative bg-bg pt-20 pb-10 overflow-hidden border-t border-stroke/50"
    >
      {/* Flipped Background Video */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 z-0 opacity-30 pointer-events-none scale-y-[-1]"
      />

      {/* Atmospheric Overlays */}
      <div className="absolute inset-0 bg-black/65 z-[1]" />
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-bg to-transparent z-[2]" />

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* GSAP Infinte Marquee Track */}
        <div className="w-full overflow-hidden border-y border-stroke/30 py-5 bg-bg/40 backdrop-blur-sm mb-16 select-none">
          <div className="flex whitespace-nowrap">
            <div ref={marqueeRef} className="flex whitespace-nowrap text-3xl md:text-5xl lg:text-6xl font-display font-medium uppercase tracking-[0.15em] text-text-primary/70">
              <span className="inline-block mr-4">{repeatedText}</span>
              <span className="inline-block mr-4">{repeatedText}</span>
            </div>
          </div>
        </div>

        {/* Center CTA block */}
        <div className="max-w-2xl px-6 text-center flex flex-col items-center mb-16 md:mb-24">
          <span className="text-[10px] text-[#89AACC] uppercase tracking-[0.3em] font-semibold mb-4 text-center">
            Get in touch
          </span>
          
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-display italic font-light tracking-tight text-text-primary mb-8 select-none">
            Let’s craft some <span className="font-sans not-italic text-[#89AACC]">magic</span>
          </h2>

          <p className="text-sm md:text-base text-muted max-w-md mb-8 leading-relaxed font-light">
            Whether you want to launch a brand, discuss high-end motion physics, or just say hello, my inbox is always open.
          </p>

          {/* Email Button with gradient border ring */}
          <a
            href="mailto:hello@michaelsmith.com"
            className="group relative inline-flex items-center gap-3 rounded-full text-sm font-semibold px-8 py-4 bg-bg border border-stroke text-text-primary transition-all hover:scale-105 active:scale-98 focus:outline-none cursor-pointer"
          >
            {/* Hover visual highlight ring */}
            <span className="absolute inset-0 rounded-full transition-opacity duration-300 opacity-0 group-hover:opacity-100 p-[1.5px] accent-gradient -z-10" />
            <span className="absolute inset-[1px] rounded-full bg-bg group-hover:block hidden" />

            <span className="relative z-10 flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#89AACC]" />
              <span>hello@michaelsmith.com</span>
            </span>
          </a>
        </div>

        {/* Footer Bar Block */}
        <div className="w-full max-w-[1240px] px-6 mt-auto border-t border-stroke/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Availability badge */}
          <div className="flex items-center gap-3 select-none">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 shadow-lg"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
            </div>
            <span className="text-[11px] text-muted font-mono uppercase tracking-[0.1em]">
              Available for projects
            </span>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {[
              { icon: Twitter, url: "https://twitter.com", label: "Twitter" },
              { icon: Linkedin, url: "https://linkedin.com", label: "LinkedIn" },
              { icon: Dribbble, url: "https://dribbble.com", label: "Dribbble" },
              { icon: Github, url: "https://github.com", label: "GitHub" },
            ].map((soc) => (
              <a
                key={soc.label}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-stroke/70 text-muted hover:text-text-primary flex items-center justify-center transition-all bg-surface/30 hover:bg-surface hover:scale-110 active:scale-95"
                aria-label={soc.label}
              >
                <soc.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Copyright vs scroll-top */}
          <div className="flex items-center gap-6">
            <span className="text-[11px] font-mono text-muted select-none">
              © 2026 SMITH. CO
            </span>
            
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-stroke bg-surface/30 text-muted hover:text-text-primary flex items-center justify-center transition-all hover:scale-110 focus:outline-none cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
