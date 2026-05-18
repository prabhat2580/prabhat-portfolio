import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Calendar, ChevronRight } from "lucide-react";
import { experiences } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";

const typeColors: Record<string, string> = {
  "Full Stack": "#00D4FF",
  Frontend: "#7C3AED",
  Recruiter: "#10D9A0",
};

export default function Experience() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section
      id="experience"
      className={`py-24 lg:py-32 ${isDark ? "bg-[#0D1320]" : "bg-[#F7F9FC]"}`}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            className="text-sm font-mono font-medium tracking-widest uppercase text-cyan-400 mb-3"
          >
            Career Timeline
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight ${
              isDark ? "text-white" : "text-[#1E2530]"
            }`}
          >
            Work{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Experience
            </span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              background: isDark
                ? "linear-gradient(to bottom, #00D4FF30, #7C3AED30, transparent)"
                : "linear-gradient(to bottom, #00D4FF20, #7C3AED20, transparent)",
            }}
          />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const accentColor = typeColors[exp.type] || "#00D4FF";
              return (
                <ExperienceCard
                  key={exp.id}
                  exp={exp}
                  index={index}
                  accentColor={accentColor}
                  isDark={isDark}
                  isLeft={index % 2 === 0}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ExpCardProps {
  exp: (typeof experiences)[0];
  index: number;
  accentColor: string;
  isDark: boolean;
  isLeft: boolean;
}

function ExperienceCard({ exp, index, accentColor, isDark, isLeft }: ExpCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const ringColor = isDark ? "#0A0F1E" : "#F0F4FF";

  return (
    <div
      ref={ref}
      className={`relative flex items-start gap-6 md:gap-0 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Timeline Node */}
      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 top-8">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: index * 0.15, type: "spring", bounce: 0.5 }}
          className="w-3 h-3 rounded-full ring-4"
          style={{
            background: accentColor,
            // ringColor is not a valid MotionStyle — use outline to simulate the ring tint
            outlineColor: ringColor,
            boxShadow: `0 0 12px ${accentColor}60, 0 0 0 4px ${ringColor}`,
          }}
        />
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: index * 0.15 + 0.1, duration: 0.6 }}
        className={`ml-14 md:ml-0 w-full md:w-[calc(50%-2rem)] ${
          isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
        }`}
      >
        <div
          className={`relative p-6 md:p-8 rounded-2xl border overflow-hidden group transition-all hover:shadow-xl ${
            isDark
              ? "bg-[#1C2333]/70 border-white/5 hover:border-white/10 shadow-black/20"
              : "bg-white/80 border-black/5 hover:border-black/10 shadow-black/5"
          }`}
          style={{ backdropFilter: "blur(20px)" }}
        >
          {/* Left accent border */}
          <div
            className="absolute top-0 left-0 bottom-0 w-0.5 rounded-full"
            style={{ background: `linear-gradient(to bottom, ${accentColor}, transparent)` }}
          />

          {/* Type badge */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <span
              className="px-2.5 py-1 rounded-lg text-xs font-bold font-mono"
              style={{
                background: `${accentColor}15`,
                border: `1px solid ${accentColor}25`,
                color: accentColor,
              }}
            >
              {exp.type}
            </span>
            <div
              className={`flex items-center gap-1.5 text-xs font-mono ${
                isDark ? "text-white/40" : "text-gray-400"
              }`}
            >
              <Calendar className="w-3 h-3" />
              {exp.duration}
            </div>
          </div>

          {/* Role & Company */}
          <h3
            className={`text-xl font-bold mb-1 ${isDark ? "text-white" : "text-[#1E2530]"}`}
          >
            {exp.role}
          </h3>
          <p style={{ color: accentColor }} className="font-semibold text-sm mb-1">
            {exp.company}
          </p>
          <div
            className={`flex items-center gap-1.5 text-xs mb-5 ${
              isDark ? "text-white/40" : "text-gray-400"
            }`}
          >
            <MapPin className="w-3 h-3" />
            {exp.location}
          </div>

          {/* Responsibilities */}
          <ul className="space-y-2 mb-6">
            {exp.responsibilities.map((r, i) => (
              <li key={i} className="flex items-start gap-2">
                <ChevronRight
                  className="w-3.5 h-3.5 mt-0.5 shrink-0"
                  style={{ color: accentColor }}
                />
                <span
                  className={`text-sm leading-relaxed ${
                    isDark ? "text-white/60" : "text-gray-600"
                  }`}
                >
                  {r}
                </span>
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {exp.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md text-xs font-mono"
                style={{
                  background: isDark ? "rgba(124,58,237,0.1)" : "rgba(124,58,237,0.07)",
                  border: "1px solid rgba(124,58,237,0.2)",
                  color: "#A78BFA",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
