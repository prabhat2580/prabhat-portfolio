import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";
import { projects, filterTags } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";

const cardGradients = {
  cyan: "from-cyan-500/20 to-transparent",
  violet: "from-violet-600/20 to-transparent",
};

export default function Projects() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  // Local state: active filter tag
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.techStack.includes(activeFilter));

  return (
    <section
      id="projects"
      className={`py-24 lg:py-32 ${isDark ? "bg-[#0A0F1E]" : "bg-[#F0F4FF]"}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            className="text-sm font-mono font-medium tracking-widest uppercase text-cyan-400 mb-3"
          >
            Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight ${
              isDark ? "text-white" : "text-[#1E2530]"
            }`}
          >
            Featured{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Projects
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
            A selection of projects showcasing my frontend, full stack, and problem-solving capabilities.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filterTags.map((tag) => (
            <motion.button
              key={tag}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveFilter(tag)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeFilter === tag
                  ? "text-white border-transparent shadow-lg"
                  : isDark
                  ? "text-white/50 border-white/10 hover:border-white/20 hover:text-white/80"
                  : "text-gray-500 border-black/10 hover:border-black/20 hover:text-gray-700"
              }`}
              style={
                activeFilter === tag
                  ? { background: "linear-gradient(135deg, #00D4FF, #7C3AED)" }
                  : {}
              }
            >
              {tag}
            </motion.button>
          ))}
        </motion.div>

        {/* Project Cards */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isDark={isDark}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-center py-16 ${isDark ? "text-white/30" : "text-gray-400"}`}
          >
            No projects match this filter.
          </motion.p>
        )}
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
  isDark: boolean;
}

function ProjectCard({ project, index, isDark }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6 }}
      className={`relative flex flex-col rounded-2xl border overflow-hidden group transition-all duration-300 ${
        isDark
          ? "bg-[#1C2333]/70 border-white/5 hover:border-cyan-500/20 shadow-black/20 hover:shadow-cyan-500/5"
          : "bg-white/80 border-black/5 hover:border-cyan-400/20 shadow-black/5"
      } shadow-xl`}
      style={{ backdropFilter: "blur(20px)" }}
    >
      {/* Top gradient accent */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${
          project.color === "cyan"
            ? "from-cyan-400 to-violet-600"
            : "from-violet-600 to-cyan-400"
        }`}
      />

      {/* Hover glow overlay */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-gradient-to-br ${
          cardGradients[project.color as keyof typeof cardGradients]
        }`}
      />

      <div className="relative p-6 flex flex-col flex-1">
        {/* Featured badge */}
        {project.featured && (
          <div className="flex items-center gap-1 mb-3">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span className="text-xs font-mono text-amber-400">Featured Project</span>
          </div>
        )}

        {/* Title */}
        <h3
          className={`text-lg font-bold mb-3 ${
            isDark ? "text-white" : "text-[#1E2530]"
          }`}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          className={`text-sm leading-relaxed mb-4 ${
            isDark ? "text-white/55" : "text-gray-600"
          }`}
        >
          {project.description}
        </p>

        {/* Bullet points */}
        <ul className="space-y-1.5 mb-5">
          {project.bullets.slice(0, 3).map((bullet, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-cyan-400 mt-2 shrink-0" />
              <span
                className={`text-xs leading-relaxed ${
                  isDark ? "text-white/45" : "text-gray-500"
                }`}
              >
                {bullet}
              </span>
            </li>
          ))}
        </ul>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-xs font-mono"
              style={{
                background: isDark
                  ? "rgba(124,58,237,0.1)"
                  : "rgba(124,58,237,0.07)",
                border: "1px solid rgba(124,58,237,0.2)",
                color: "#A78BFA",
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(0,212,255,0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #00D4FF, #7C3AED)" }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Demo
          </motion.a>
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-semibold border transition-colors ${
              isDark
                ? "border-white/10 text-white/60 hover:border-white/20 hover:text-white"
                : "border-black/10 text-gray-600 hover:border-black/20 hover:text-gray-900"
            }`}
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
