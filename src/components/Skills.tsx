import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Server, Wrench } from "lucide-react";
import { skills } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";

interface Skill {
  name: string;
  level: number;
}

function SkillBar({
  skill,
  index,
  inView,
  accentColor,
}: {
  skill: Skill;
  index: number;
  inView: boolean;
  accentColor: string;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span
          className={`text-sm font-medium ${isDark ? "text-white/80" : "text-gray-700"}`}
        >
          {skill.name}
        </span>
        <span className="text-xs font-mono" style={{ color: accentColor }}>
          {skill.level}%
        </span>
      </div>
      <div
        className={`h-1.5 rounded-full overflow-hidden ${
          isDark ? "bg-white/5" : "bg-black/5"
        }`}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ delay: 0.3 + index * 0.07, duration: 0.9, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, #00D4FF, ${accentColor})`,
          }}
        />
      </div>
    </motion.div>
  );
}

interface SkillCategoryProps {
  title: string;
  skillList: Skill[];
  icon: React.ReactNode;
  accentColor: string;
  delay?: number;
}

function SkillCategory({
  title,
  skillList,
  icon,
  accentColor,
  delay = 0,
}: SkillCategoryProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -4 }}
      className={`relative p-6 md:p-8 rounded-2xl border overflow-hidden transition-all duration-300 ${
        isDark
          ? "bg-[#1C2333]/60 border-white/5 hover:border-white/10"
          : "bg-white/70 border-black/5 hover:border-black/10"
      }`}
      style={{ backdropFilter: "blur(20px)" }}
    >
      {/* Top glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-60"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}40, transparent)`,
        }}
      />

      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${accentColor}20, ${accentColor}10)`,
            border: `1px solid ${accentColor}25`,
          }}
        >
          <span style={{ color: accentColor }}>{icon}</span>
        </div>
        <h3
          className={`font-bold text-lg ${isDark ? "text-white" : "text-[#1E2530]"}`}
        >
          {title}
        </h3>
      </div>

      <div className="space-y-4">
        {skillList.map((skill, i) => (
          <SkillBar
            key={skill.name}
            skill={skill}
            index={i}
            inView={inView}
            accentColor={accentColor}
          />
        ))}
      </div>

      {/* Corner decoration */}
      <div
        className="absolute bottom-0 right-0 w-24 h-24 rounded-tl-full opacity-5"
        style={{ background: accentColor }}
      />
    </motion.div>
  );
}

export default function Skills() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section
      id="skills"
      className={`py-24 lg:py-32 ${isDark ? "bg-[#0A0F1E]" : "bg-[#F0F4FF]"}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            className="text-sm font-mono font-medium tracking-widest uppercase text-cyan-400 mb-3"
          >
            Technical Expertise
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight ${
              isDark ? "text-white" : "text-[#1E2530]"
            }`}
          >
            Skills &{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Technologies
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className={`mt-4 max-w-xl mx-auto text-sm md:text-base ${
              isDark ? "text-white/50" : "text-gray-500"
            }`}
          >
            A comprehensive toolkit built through hands-on project experience and
            continuous learning.
          </motion.p>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkillCategory
            title="Frontend"
            skillList={skills.frontend}
            icon={<Code2 className="w-5 h-5" />}
            accentColor="#00D4FF"
            delay={0}
          />
          <SkillCategory
            title="Backend"
            skillList={skills.backend}
            icon={<Server className="w-5 h-5" />}
            accentColor="#7C3AED"
            delay={0.15}
          />
          <SkillCategory
            title="Tools & Others"
            skillList={skills.tools}
            icon={<Wrench className="w-5 h-5" />}
            accentColor="#10D9A0"
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
}
