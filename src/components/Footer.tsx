import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, Code2 } from "lucide-react";
import { personalInfo } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className={`py-10 border-t ${
        isDark
          ? "bg-[#080C18] border-white/5"
          : "bg-[#F0F4FF] border-black/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-gradient-to-br from-cyan-400 to-violet-600">
              <Code2 className="w-3.5 h-3.5 text-white" />
            </div>
            <span
              className="font-black text-base tracking-tight"
              style={{
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Prabhat Singh
            </span>
          </div>

          {/* Nav */}
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className={`text-xs font-medium transition-colors ${
                    isDark
                      ? "text-white/35 hover:text-white/70"
                      : "text-gray-400 hover:text-gray-700"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Socials */}
          <div className="flex items-center gap-2">
            {[
              { href: personalInfo.linkedin, icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
              { href: personalInfo.github, icon: <Github className="w-4 h-4" />, label: "GitHub" },
              { href: `mailto:${personalInfo.email}`, icon: <Mail className="w-4 h-4" />, label: "Email" },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                aria-label={s.label}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                  isDark
                    ? "text-white/30 hover:text-white/70 bg-white/3 hover:bg-white/8"
                    : "text-gray-400 hover:text-gray-700 bg-black/3 hover:bg-black/8"
                }`}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        <div
          className={`mt-8 pt-6 border-t text-center text-xs ${
            isDark
              ? "border-white/5 text-white/20"
              : "border-black/5 text-gray-400"
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            © {new Date().getFullYear()} Prabhat Singh. Built with
            <Heart className="w-3 h-3 text-red-400 fill-red-400 mx-0.5" />
            using React, Vite & Tailwind CSS.
          </span>
        </div>
      </div>
    </footer>
  );
}
