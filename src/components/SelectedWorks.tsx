import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "../types";
import { X, ArrowRight, ExternalLink, Calendar, Code, CheckCircle, ChevronRight } from "lucide-react";

export default function SelectedWorks() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "automotive-motion",
      title: "Automotive Motion",
      category: "CGI & Interaction Study",
      image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200",
      colSpan: "md:col-span-7",
    },
    {
      id: "urban-architecture",
      title: "Urban Architecture",
      category: "Spatial Experience",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200",
      colSpan: "md:col-span-5",
    },
    {
      id: "human-perspective",
      title: "Human Perspective",
      category: "Interactive Editorial",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200",
      colSpan: "md:col-span-5",
    },
    {
      id: "brand-identity",
      title: "Brand Identity",
      category: "Design System & Strategy",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200",
      colSpan: "md:col-span-7",
    },
  ];

  // Details for project modal/sidebar details popup
  const projectDetails: Record<string, {
    year: string;
    client: string;
    role: string;
    tech: string[];
    description: string;
    deliverables: string[];
  }> = {
    "automotive-motion": {
      year: "2026",
      client: "Aether Motors",
      role: "Lead Creative Technologist",
      tech: ["WebGL", "Three.js", "GSAP ScrollTrigger", "GLSL shaders"],
      description: "An immersive digital configuration showroom for the next generation of luxury electric vehicles. We blended custom high-performance 3D shaders with complex scroll physics to emulate aerodynamic glide and material depth under varying high-altitude lighting.",
      deliverables: ["Interactive 3D configurator", "Real-time physics engine", "Custom fluid shaders", "Brand visual direction"],
    },
    "urban-architecture": {
      year: "2025",
      client: "Metropolis Lab",
      role: "Lead Interactive Architect",
      tech: ["Next.js", "Tailwind CSS", "Mapbox SDK", "D3.js integration"],
      description: "A spatial intelligence platform analyzing volumetric density and lighting paths across hyper-dense city blocks. Developed a bespoke rendering layer mapping diurnal shade trends to support sustainability research and green design optimizations.",
      deliverables: ["Solar incidence matrix", "Interactive demographic layers", "Data visual dashboards", "Mobile-optimized field tool"],
    },
    "human-perspective": {
      year: "2026",
      client: "Vague Magazine",
      role: "Front-end Craftsman",
      tech: ["Vite", "Framer Motion", "hls.js video-scrolling", "SVG Path animations"],
      description: "A digital editorial exhibition exploring portraits of isolated craft workers. We treated each profile as a continuous, cinematic scroll-linked timeline where text typography floats effortlessly across soundscapes and raw archival footage.",
      deliverables: ["Custom audio-linked timeline", "Responsive layout systems", "Interactive catalog archive", "Lossless asset delivery pipeline"],
    },
    "brand-identity": {
      year: "2025",
      client: "Zenith Inc.",
      role: "Identity Consultant & Developer",
      tech: ["Figma Enterprise", "Brand guidelines API", "CSS variables engine"],
      description: "A living, programmatic identity system for a leading AI infrastructure firm. The visual language scales from sub-pixel icons up to gigantic generative banners dynamically matching current network nodes. Hand-crafted color spacing rules built in pure SCSS.",
      deliverables: ["Generative brand algorithm", "Component guidelines documentation", "Sub-pixel system icon library", "Design-to-code compiler tool"],
    },
  };

  return (
    <section id="work" className="bg-bg py-20 px-6 md:px-10 lg:px-16 border-t border-stroke/50">
      <div className="max-w-[1240px] mx-auto">
        
        {/* Header Block using Framer Motion whileInView */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16"
        >
          <div>
            <div className="flex items-center gap-3 mb-4 select-none">
              <div className="w-8 h-[1px] bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">Selected Work</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
              Featured <span className="font-display italic">projects</span>
            </h2>
            
            <p className="text-sm md:text-base text-muted max-w-md mt-4 leading-relaxed">
              A selection of projects I've worked on, from concept to launch, integrating custom development with design intent.
            </p>
          </div>

          {/* Desktop Only header CTA */}
          <button 
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="hidden md:inline-flex items-center gap-2 group relative rounded-full text-xs font-semibold uppercase tracking-[0.1em] text-text-primary bg-surface border border-stroke px-6 py-3 transition-all hover:scale-105 select-none focus:outline-none cursor-pointer"
          >
            <span className="absolute inset-x-0 -bottom-px h-[2px] accent-gradient scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            Let's start yours
            <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:text-text-primary group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7">
          {projects.map((project, index) => {
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
                onClick={() => setSelectedProject(project)}
                className={`group relative rounded-3xl overflow-hidden bg-surface border border-stroke shadow-2xl cursor-pointer ${project.colSpan} aspect-[4/3] md:aspect-auto md:h-[480px]`}
              >
                {/* Visual Asset Container */}
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Halftone / Textured Overlay */}
                  <div className="halftone-overlay opacity-[0.12] mix-blend-multiply absolute inset-0 pointer-events-none" />

                  {/* Gentle shadow gradient in card default state */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-[2]" />
                  
                  {/* Default Static Labels */}
                  <div className="absolute bottom-6 left-6 right-6 z-[3] flex flex-col gap-1.5 transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-2">
                    <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-medium">{project.category}</span>
                    <h3 className="text-xl md:text-2xl font-light text-text-primary tracking-tight">{project.title}</h3>
                  </div>

                  {/* Interaction Hover States: Blur + Reveal Custom Pill */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 backdrop-blur-md transition-all duration-350 flex items-center justify-center z-10">
                    
                    {/* Centered Hover Pill with Animated Gradient Border */}
                    <div className="relative rounded-full p-[1px] overflow-hidden transform translate-y-4 group-hover:translate-y-0 transition-all duration-350 delay-75 shadow-lg">
                      <div className="absolute inset-0 accent-gradient animate-gradient-shift rounded-full" />
                      
                      {/* Inside details pill */}
                      <div className="relative bg-white text-black text-xs font-semibold px-6 py-3 rounded-full flex items-center gap-2 tracking-[0.05em] select-none">
                        <span>VIEW — </span>
                        <span className="font-display italic text-sm text-[#4E85BF] -translate-y-[1px]">{project.title}</span>
                        <ChevronRight className="w-4 h-4 text-[#4E85BF]" />
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* High-Fidelity Details Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (() => {
          const detail = projectDetails[selectedProject.id];
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 md:p-6"
            >
              <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="w-full max-w-4xl bg-surface border border-stroke rounded-[32px] overflow-hidden max-h-[90vh] flex flex-col md:flex-row shadow-2xl relative"
              >
                {/* Dismiss button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-bg/70 border border-stroke text-muted hover:text-text-primary flex items-center justify-center transition-all hover:scale-110 cursor-pointer focus:outline-none"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Left side: Media Preview */}
                <div className="w-full md:w-1/2 relative min-h-[250px] md:min-h-[auto] bg-bg overflow-hidden flex items-center">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-surface" />
                  <div className="halftone-overlay opacity-[0.08] mix-blend-multiply absolute inset-0" />
                </div>

                {/* Right side: Information */}
                <div className="w-full md:w-1/2 p-6 md:p-10 lg:p-12 overflow-y-auto max-h-[60vh] md:max-h-[90vh]">
                  {/* Category Header */}
                  <span className="text-[10px] text-[#89AACC] uppercase tracking-[0.25em] font-medium block mb-2">{selectedProject.category}</span>
                  
                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl text-text-primary font-light tracking-tight mb-8">
                    {selectedProject.title}
                  </h3>

                  {/* Fact Sheet */}
                  <div className="grid grid-cols-2 gap-y-4 gap-x-6 border-y border-stroke/50 py-5 mb-6 text-sm font-normal">
                    <div className="flex flex-col gap-1">
                      <span className="text-muted text-[11px] uppercase tracking-wider block">Completed</span>
                      <span className="text-text-primary flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#89AACC]" /> {detail?.year}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-muted text-[11px] uppercase tracking-wider block">Client</span>
                      <span className="text-text-primary">{detail?.client}</span>
                    </div>

                    <div className="col-span-2 flex flex-col gap-1">
                      <span className="text-muted text-[11px] uppercase tracking-wider block">Role</span>
                      <span className="text-text-primary">{detail?.role}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted text-sm md:text-base leading-relaxed mb-6 font-light">
                    {detail?.description}
                  </p>

                  {/* Core Deliverables */}
                  <div className="mb-6">
                    <span className="text-text-primary font-medium text-xs uppercase tracking-widest block mb-3">Key Deliverables</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted">
                      {detail?.deliverables.map((deliv, dIdx) => (
                        <li key={dIdx} className="flex items-center gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-[#4E85BF] shrink-0" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack badges */}
                  <div>
                    <span className="text-text-primary font-medium text-xs uppercase tracking-widest block mb-3">Technologies</span>
                    <div className="flex flex-wrap gap-2">
                      {detail?.tech.map((technology, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-mono border border-stroke bg-bg text-text-primary px-3 py-1 rounded-full text-center"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
