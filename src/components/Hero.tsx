import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ChevronDown,
  ExternalLink,
  Phone,
} from "lucide-react";
import { personalInfo } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";

const ROLES = personalInfo.roles;

const FLOAT_ICONS = [
  { label: "React", color: "#61DAFB", pos: "top-[18%] left-[8%]", delay: 0 },
  { label: "Next.js", color: "#ffffff", pos: "top-[12%] right-[12%]", delay: 1 },
  { label: "Node", color: "#68A063", pos: "bottom-[30%] left-[5%]", delay: 2 },
  { label: "TS", color: "#3178C6", pos: "bottom-[20%] right-[8%]", delay: 0.5 },
  { label: "PG", color: "#336791", pos: "top-[40%] left-[3%]", delay: 1.5 },
  { label: "Git", color: "#F05032", pos: "top-[55%] right-[4%]", delay: 2.5 },
];

function TypingEffect() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = ROLES[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        timeoutRef.current = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          60
        );
      } else {
        timeoutRef.current = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeoutRef.current = setTimeout(
          () => setDisplayed(displayed.slice(0, -1)),
          35
        );
      } else {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        setTyping(true);
      }
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayed, typing, roleIndex]);

  return (
    <span className="inline-flex items-center gap-1">
      <span
        style={{
          background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {displayed}
      </span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8, ease: [1, 0, 1, 0] }}
        className="inline-block w-0.5 h-8 md:h-10 lg:h-12 bg-cyan-400 rounded-full align-middle"
      />
    </span>
  );
}

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex flex-col items-center justify-center overflow-hidden ${
        isDark ? "bg-[#0A0F1E]" : "bg-[#F0F4FF]"
      }`}
    >
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{ background: "rgba(0,212,255,0.08)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, -25, 0], y: [0, 30, 0] }}
          transition={{ repeat: Infinity, duration: 15, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-32 -right-32 w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{ background: "rgba(124,58,237,0.08)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ background: "rgba(0,212,255,0.04)" }}
        />
      </div>

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {FLOAT_ICONS.map((icon) => (
          <motion.div
            key={icon.label}
            animate={{ y: [0, -14, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4 + icon.delay,
              ease: "easeInOut",
              delay: icon.delay,
            }}
            className={`absolute ${icon.pos} w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold font-mono`}
            style={{
              background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
              border: `1px solid ${icon.color}30`,
              color: icon.color,
              backdropFilter: "blur(8px)",
            }}
          >
            {icon.label}
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 text-center pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm font-medium"
          style={{
            background: isDark ? "rgba(0,212,255,0.08)" : "rgba(0,212,255,0.1)",
            border: "1px solid rgba(0,212,255,0.2)",
            color: "#00D4FF",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className={`text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-4 ${
            isDark ? "text-white" : "text-[#1E2530]"
          }`}
        >
          Prabhat Singh
        </motion.h1>

        {/* Typing Role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 h-12 flex items-center justify-center"
        >
          <TypingEffect />
        </motion.div>

        {/* Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className={`max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-10 ${
            isDark ? "text-white/60" : "text-gray-600"
          }`}
        >
          {personalInfo.introduction}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(0,212,255,0.35)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection("projects")}
            className="px-6 py-3 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
            style={{ background: "linear-gradient(135deg, #00D4FF, #7C3AED)" }}
          >
            <ExternalLink className="w-4 h-4" />
            View Projects
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection("contact")}
            className={`px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 border transition-colors ${
              isDark
                ? "border-violet-500/30 text-violet-300 hover:border-violet-500/60 hover:bg-violet-500/10"
                : "border-violet-400/30 text-violet-600 hover:border-violet-500/60 hover:bg-violet-50"
            }`}
          >
            <Mail className="w-4 h-4" />
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
          className="flex items-center justify-center gap-4 mb-16"
        >
          {[
            {
              href: personalInfo.linkedin,
              icon: <Linkedin className="w-5 h-5" />,
              label: "LinkedIn",
            },
            {
              href: personalInfo.github,
              icon: <Github className="w-5 h-5" />,
              label: "GitHub",
            },
            {
              href: `mailto:${personalInfo.email}`,
              icon: <Mail className="w-5 h-5" />,
              label: "Email",
            },
            {
              href: `tel:${personalInfo.phone}`,
              icon: <Phone className="w-5 h-5" />,
              label: "Phone",
            },
          ].map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label={link.label}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                isDark
                  ? "bg-white/5 hover:bg-cyan-500/15 border border-white/5 hover:border-cyan-500/30 text-white/50 hover:text-cyan-400"
                  : "bg-black/5 hover:bg-cyan-50 border border-black/5 hover:border-cyan-400/30 text-gray-500 hover:text-cyan-600"
              }`}
            >
              {link.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        onClick={() => scrollToSection("about")}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group"
        aria-label="Scroll down"
      >
        <span
          className={`text-xs font-mono tracking-widest uppercase ${
            isDark ? "text-white/30" : "text-gray-400"
          }`}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className={isDark ? "text-white/30" : "text-gray-400"}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
