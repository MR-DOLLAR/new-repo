import { motion } from "framer-motion";
import { Award, Briefcase, Smile } from "lucide-react";
import { StatItem } from "../types";

export default function Stats() {
  const stats: (StatItem & { icon: any; subtext: string })[] = [
    {
      value: "10+",
      label: "Years Experience",
      subtext: "Architecting visual UI systems & interactive platforms.",
      icon: Briefcase,
    },
    {
      value: "95+",
      label: "Projects Done",
      subtext: "From exploratory code concepts to complete corporate solutions.",
      icon: Award,
    },
    {
      value: "200%",
      label: "Satisfied Clients",
      subtext: "Establishing long term partnerships built on digital excellence.",
      icon: Smile,
    },
  ];

  return (
    <section id="stats" className="bg-bg py-24 px-6 md:px-10 lg:px-16 border-t border-stroke/50 relative overflow-hidden">
      {/* Background ambient point */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 accent-gradient rounded-full opacity-[0.03] blur-[150px] pointer-events-none" />

      <div className="max-w-[1240px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, idx) => {
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
                className="group relative bg-surface/20 border border-stroke/50 hover:border-stroke p-8 md:p-10 rounded-[32px] transition-all duration-300 hover:bg-surface/40 hover:scale-[1.01]"
              >
                {/* Accent line helper */}
                <div className="absolute top-0 left-10 right-10 h-[2px] accent-gradient scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center rounded-full" />

                {/* Stat Icon */}
                <div className="w-10 h-10 rounded-xl bg-surface border border-stroke flex items-center justify-center text-muted group-hover:text-[#89AACC] mb-6 transition-all duration-300 group-hover:scale-105">
                  {idx === 0 && <Briefcase className="w-5 h-5" />}
                  {idx === 1 && <Award className="w-5 h-5" />}
                  {idx === 2 && <Smile className="w-5 h-5" />}
                </div>

                {/* Big numeric display value */}
                <span className="text-5xl md:text-6xl lg:text-7xl font-display font-medium text-text-primary tracking-tighter block mb-2 group-hover:text-white transition-colors">
                  {stat.value}
                </span>

                {/* Label */}
                <span className="text-sm font-medium text-[#89AACC] uppercase tracking-wider block mb-3 font-mono">
                  {stat.label}
                </span>

                {/* Subtext description */}
                <p className="text-xs text-muted leading-relaxed font-light">
                  {stat.subtext}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
