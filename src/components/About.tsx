import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FolderOpen,
  Server,
  Monitor,
  Smartphone,
  MapPin,
  Briefcase,
  GraduationCap,
  Zap,
} from "lucide-react";
import { stats, strengths } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";

const iconMap: Record<string, React.ReactNode> = {
  FolderOpen: <FolderOpen className="w-6 h-6" />,
  Server: <Server className="w-6 h-6" />,
  Monitor: <Monitor className="w-6 h-6" />,
  Smartphone: <Smartphone className="w-6 h-6" />,
};

function StatCard({
  stat,
  index,
}: {
  stat: { value: string; label: string; icon: string };
  index: number;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={`relative p-6 rounded-2xl border text-center overflow-hidden group transition-all ${
        isDark
          ? "bg-[#1C2333]/60 border-white/5 hover:border-cyan-500/20"
          : "bg-white/60 border-black/5 hover:border-cyan-400/20"
      }`}
      style={{ backdropFilter: "blur(20px)" }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{
          background: isDark
            ? "linear-gradient(135deg, rgba(0,212,255,0.03), rgba(124,58,237,0.03))"
            : "linear-gradient(135deg, rgba(0,212,255,0.05), rgba(124,58,237,0.05))",
        }}
      />
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
        style={{
          background: "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(124,58,237,0.15))",
          color: "#00D4FF",
        }}
      >
        {iconMap[stat.icon]}
      </div>
      <div
        className="text-3xl font-black mb-1 font-mono"
        style={{
          background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {stat.value}
      </div>
      <div
        className={`text-sm font-medium ${isDark ? "text-white/50" : "text-gray-500"}`}
      >
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function About() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 lg:py-32 ${isDark ? "bg-[#0D1320]" : "bg-[#F7F9FC]"}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.p
            variants={itemVariants}
            className="text-sm font-mono font-medium tracking-widest uppercase text-cyan-400 mb-3"
          >
            About Me
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight ${
              isDark ? "text-white" : "text-[#1E2530]"
            }`}
          >
            Crafting Digital{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Experiences
            </span>
          </motion.h2>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Summary */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className={`p-6 rounded-2xl border ${
                isDark
                  ? "bg-[#1C2333]/60 border-white/5"
                  : "bg-white/60 border-black/5"
              }`}
              style={{ backdropFilter: "blur(20px)" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(124,58,237,0.15))",
                  }}
                >
                  <Briefcase className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3
                    className={`font-bold text-sm ${isDark ? "text-white" : "text-[#1E2530]"}`}
                  >
                    Full Stack Developer Intern
                  </h3>
                  <p className="text-xs text-cyan-400 font-mono">
                    Novostack · Noida, India
                  </p>
                </div>
              </div>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-white/60" : "text-gray-600"
                }`}
              >
                Currently working as a Full Stack Developer Intern at Novostack,
                contributing to the{" "}
                <span className="text-cyan-400 font-medium">Direct Credit CRM</span> —
                a live enterprise client project. Building production-grade frontend
                modules with React.js &amp; Next.js and backend APIs with Node.js,
                Express.js, and PostgreSQL.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className={`p-6 rounded-2xl border ${
                isDark
                  ? "bg-[#1C2333]/60 border-white/5"
                  : "bg-white/60 border-black/5"
              }`}
              style={{ backdropFilter: "blur(20px)" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(124,58,237,0.15))",
                  }}
                >
                  <GraduationCap className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h3
                    className={`font-bold text-sm ${isDark ? "text-white" : "text-[#1E2530]"}`}
                  >
                    B.Tech — Computer Science &amp; Engineering
                  </h3>
                  <p className="text-xs text-violet-400 font-mono">
                    KCC ITM Greater Noida · AKTU · 2020–2024
                  </p>
                </div>
              </div>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-white/60" : "text-gray-600"
                }`}
              >
                Graduated with a degree in Computer Science &amp; Engineering, building
                a solid foundation in data structures, algorithms, software engineering
                principles, and full-stack web development.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className={`p-6 rounded-2xl border ${
                isDark
                  ? "bg-[#1C2333]/60 border-white/5"
                  : "bg-white/60 border-black/5"
              }`}
              style={{ backdropFilter: "blur(20px)" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span
                  className={`text-sm font-medium ${isDark ? "text-white/70" : "text-gray-700"}`}
                >
                  Noida, India
                </span>
              </div>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-white/60" : "text-gray-600"
                }`}
              >
                Passionate about building scalable applications, creating reusable
                component libraries, and integrating robust APIs. Committed to clean
                code architecture, performance optimization, and delivering exceptional
                user experiences.
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Strengths */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div
              variants={itemVariants}
              className={`p-8 rounded-2xl border h-full ${
                isDark
                  ? "bg-[#1C2333]/60 border-white/5"
                  : "bg-white/60 border-black/5"
              }`}
              style={{ backdropFilter: "blur(20px)" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(124,58,237,0.15))",
                  }}
                >
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
                <h3
                  className={`font-bold text-lg ${isDark ? "text-white" : "text-[#1E2530]"}`}
                >
                  Core Strengths
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {strengths.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.07 }}
                    whileHover={{ scale: 1.05, y: -1 }}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium cursor-default"
                    style={{
                      background: isDark
                        ? "rgba(124,58,237,0.12)"
                        : "rgba(124,58,237,0.08)",
                      border: "1px solid rgba(124,58,237,0.2)",
                      color: "#A78BFA",
                      fontFamily: "JetBrains Mono, monospace",
                    }}
                  >
                    {s}
                  </motion.span>
                ))}
              </div>

              <div
                className="mt-8 pt-8 border-t"
                style={{
                  borderColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)",
                }}
              >
                <p
                  className={`text-sm leading-relaxed italic ${
                    isDark ? "text-white/40" : "text-gray-400"
                  }`}
                >
                  "I believe in writing code that is not just functional, but elegant,
                  maintainable, and a joy to work with. Every line is a commitment to
                  quality."
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
