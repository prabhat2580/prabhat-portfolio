import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, BookOpen, School } from "lucide-react";
import { education } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";

const iconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-6 h-6" />,
  School: <School className="w-6 h-6" />,
};

const cardAccents = ["#00D4FF", "#7C3AED", "#10D9A0"];

export default function Education() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section
      id="education"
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
            Academic Background
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight ${
              isDark ? "text-white" : "text-[#1E2530]"
            }`}
          >
            Education &{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Qualifications
            </span>
          </motion.h2>
        </div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, index) => {
            const accent = cardAccents[index] || "#00D4FF";
            return (
              <EducationCard
                key={edu.id}
                edu={edu}
                index={index}
                accent={accent}
                isDark={isDark}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface EduCardProps {
  edu: (typeof education)[0];
  index: number;
  accent: string;
  isDark: boolean;
}

function EducationCard({ edu, index, accent, isDark }: EduCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className={`relative p-6 md:p-8 rounded-2xl border overflow-hidden group transition-all ${
        isDark
          ? "bg-[#1C2333]/70 border-white/5 hover:border-white/10"
          : "bg-white/80 border-black/5 hover:border-black/10"
      }`}
      style={{ backdropFilter: "blur(20px)" }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
      />

      {/* Background decoration */}
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-5 transition-opacity group-hover:opacity-10"
        style={{ background: accent }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
        style={{
          background: `linear-gradient(135deg, ${accent}20, ${accent}10)`,
          border: `1px solid ${accent}25`,
          color: accent,
        }}
      >
        {iconMap[edu.icon]}
      </div>

      {/* Grade Badge */}
      <span
        className="inline-block px-2 py-0.5 rounded-md text-xs font-mono mb-3"
        style={{
          background: `${accent}15`,
          border: `1px solid ${accent}25`,
          color: accent,
        }}
      >
        {edu.grade}
      </span>

      {/* Degree */}
      <h3
        className={`text-base font-bold leading-snug mb-2 ${
          isDark ? "text-white" : "text-[#1E2530]"
        }`}
      >
        {edu.degree}
      </h3>

      {/* Institution */}
      <p
        className={`text-sm font-semibold mb-1 ${
          isDark ? "text-white/70" : "text-gray-700"
        }`}
      >
        {edu.institution}
      </p>

      {/* University */}
      {edu.university && (
        <p
          className={`text-xs mb-3 ${isDark ? "text-white/40" : "text-gray-400"}`}
        >
          {edu.university}
        </p>
      )}

      {/* Duration */}
      <div
        className={`flex items-center gap-1.5 text-xs font-mono ${
          isDark ? "text-white/35" : "text-gray-400"
        }`}
      >
        <span style={{ color: accent }}>▸</span>
        {edu.duration}
      </div>
    </motion.div>
  );
}
