import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, Award, BookOpen, Layers, CheckCircle } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const experiences = [
    {
      role: "Lead Creative Technologist",
      company: "Aether Motors",
      period: "2025 - Present",
      location: "Chicago, IL (Hybrid)",
      highlights: [
        "Architecting modern immersive 3D showrooms using React Three Fiber, GLSL shaders, and custom physics.",
        "Created an interactive visual design compiler that accelerated layout handoff speeds by 40%.",
        "Lead a small, multi-disciplinary team of motion developers and core visual designers."
      ]
    },
    {
      role: "Senior Front-end Craftsman",
      company: "Zenith Design",
      period: "2022 - 2025",
      location: "New York, NY (Remote)",
      highlights: [
        "Crafted robust high-performance digital identity guidelines platforms for Fortune 500 AI infrastructure clients.",
        "Authored programmatic CSS variable state engines supporting infinite sub-pixel asset transformations.",
        "Reduced package chunk payloads by 35% through meticulous tree-shaking and dynamic module loaders."
      ]
    },
    {
      role: "User-Interface Developer",
      company: "Metropolis Lab",
      period: "2019 - 2022",
      location: "Chicago, IL (Onsite)",
      highlights: [
        "Developed custom geospatial web dashboards rendering volumetric solar path analysis in real time.",
        "Integrated Mapbox vectors and custom D3 modules mapping hyper-dense municipal shade patterns.",
        "Engineered strict accessible client platforms conforming to WCAG AA parameters."
      ]
    }
  ];

  const education = [
    {
      degree: "M.S. in Human-Computer Interaction",
      school: "Georgia Institute of Technology",
      period: "2017 - 2019",
      location: "Atlanta, GA"
    },
    {
      degree: "B.S. in Computer Science",
      school: "Northwestern University",
      period: "2013 - 2017",
      location: "Evanston, IL"
    }
  ];

  const skills = [
    { category: "Interactions & Graphics", list: ["WebGL", "Three.js", "GSAP Physics", "Framer Motion", "GLSL shaders"] },
    { category: "Frameworks & Logic", list: ["React", "TypeScript", "Next.js", "Vite", "Node.js", "REST / GraphQL"] },
    { category: "Aesthetics & Systems", list: ["Design Systems", "Tailwind CSS", "Figma", "Programmatic SVG", "A11y (WCAG)"] }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 md:p-6 select-none"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-full max-w-4xl bg-surface border border-stroke rounded-[32px] overflow-hidden max-h-[85vh] flex flex-col shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Close */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-bg/70 border border-stroke text-muted hover:text-text-primary flex items-center justify-center transition-all hover:scale-110 cursor-pointer focus:outline-none"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Scroll Content */}
            <div className="overflow-y-auto p-8 md:p-12 no-scrollbar flex-1">
              
              {/* Profile Block */}
              <div className="mb-10 text-center md:text-left">
                <span className="text-[10px] text-[#89AACC] font-mono tracking-[0.25em] uppercase block mb-2">Curriculum Vitae</span>
                <h3 className="text-3xl md:text-4xl text-text-primary font-light font-display italic tracking-tight mb-4">
                  Michael Smith
                </h3>
                <p className="text-muted text-sm md:text-base leading-relaxed max-w-2xl font-light">
                  Creative Developer and Front-end Engineer specializing in graphics, fluid motion choreographies, layout design and high-performance Web systems. 
                </p>
              </div>

              {/* Grid split */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 border-t border-stroke/50 pt-10">
                
                {/* Left Side: Work list (Span 8) */}
                <div className="md:col-span-8 flex flex-col gap-8">
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="w-4 h-4 text-[#89AACC]" />
                    <span className="text-xs text-text-primary uppercase tracking-[0.15em] font-medium">Work Experience</span>
                  </div>

                  <div className="relative border-l border-stroke/70 pl-6 ml-2 space-y-8">
                    {experiences.map((exp, idx) => (
                      <div key={idx} className="relative group">
                        {/* Timeline timeline point indicator */}
                        <div className="absolute -left-[31px] top-1.5 w-2 h-2 rounded-full bg-stroke border-2 border-surface group-hover:bg-[#89AACC] group-hover:scale-125 transition-all duration-300" />
                        
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                          <h4 className="text-base font-medium text-text-primary/95 group-hover:text-white transition-colors">
                            {exp.role}
                          </h4>
                          <span className="text-xs text-[#89AACC] font-mono font-light shrink-0 flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {exp.period}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-muted mb-3 font-mono">
                          <span className="text-muted/95 uppercase font-semibold">{exp.company}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {exp.location}</span>
                        </div>

                        <ul className="space-y-2 text-xs text-muted leading-relaxed font-light">
                          {exp.highlights.map((hlt, hIdx) => (
                            <li key={hIdx} className="flex items-start gap-2">
                              <CheckCircle className="w-3 h-3 text-[#4E85BF] shrink-0 mt-0.5" />
                              <span>{hlt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side: Skills & Education (Span 4) */}
                <div className="md:col-span-4 flex flex-col gap-10">
                  
                  {/* Skill Category Stack */}
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4 text-[#89AACC]" />
                      <span className="text-xs text-text-primary uppercase tracking-[0.15em] font-medium">Core Skills</span>
                    </div>

                    <div className="space-y-4">
                      {skills.map((sk, idx) => (
                        <div key={idx} className="bg-bg border border-stroke/60 p-4 rounded-2xl">
                          <span className="text-[10px] text-muted uppercase font-mono tracking-wider block mb-2 font-semibold">
                            {sk.category}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {sk.list.map((item, iIdx) => (
                              <span
                                key={iIdx}
                                className="text-[10px] font-mono bg-surface border border-stroke px-2 py-0.5 rounded text-text-primary/95"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education Stack */}
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-[#89AACC]" />
                      <span className="text-xs text-text-primary uppercase tracking-[0.15em] font-medium">Education</span>
                    </div>

                    <div className="space-y-5">
                      {education.map((edu, idx) => (
                        <div key={idx} className="flex flex-col gap-1 step-edu">
                          <h5 className="text-xs font-medium text-text-primary">
                            {edu.degree}
                          </h5>
                          <div className="text-[11px] font-mono text-muted flex flex-col gap-0.5">
                            <span className="font-semibold uppercase text-muted/95">{edu.school}</span>
                            <span className="flex items-center justify-between mt-1 select-none font-light">
                              <span className="flex items-center gap-1 text-[10px] text-[#89AACC]"><Calendar className="w-2.5 h-2.5" /> {edu.period}</span>
                              <span className="text-[10px]">{edu.location}</span>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
