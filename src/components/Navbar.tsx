import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, Code2 } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(totalHeight > 0 ? (scrollY / totalHeight) * 100 : 0);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const isDark = theme === "dark";

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-[100]">
        <motion.div
          className="h-full"
          style={{
            background: "linear-gradient(90deg, #00D4FF, #7C3AED)",
            width: `${scrollProgress}%`,
          }}
        />
      </div>

      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={
          scrolled
            ? {
                backgroundColor: isDark ? "#0A0F1E" : "#FFFFFF",
                borderBottom: isDark
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "1px solid rgba(0,0,0,0.06)",
              }
            : { backgroundColor: "transparent" }
        }
        className="fixed top-0.5 left-0 right-0 z-50 transition-all duration-300"
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
              }}
            >
              <Code2 size={16} color="#ffffff" strokeWidth={2.5} />
            </div>
            <span
              className="font-black text-lg tracking-tight"
              style={{
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Prabhat
            </span>
          </motion.a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    style={{
                      color: isActive
                        ? "#00D4FF"
                        : isDark
                        ? "rgba(255,255,255,0.6)"
                        : "#4B5563",
                    }}
                    className="relative px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-200"
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-md"
                        style={{ background: "rgba(0,212,255,0.08)" }}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>

            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              onClick={toggleTheme}
              aria-label="Toggle theme"
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
                border: "none",
                outline: "none",
                backgroundColor: isDark ? "#2D3748" : "#CBD5E0",
                isolation: "isolate",
                position: "relative",
                zIndex: 10,
              }}
            >
              {isDark ? (
                <Sun
                  size={16}
                  color="#FACC15"
                  strokeWidth={2}
                  style={{ display: "block", flexShrink: 0 }}
                />
              ) : (
                <Moon
                  size={16}
                  color="#4F46E5"
                  strokeWidth={2}
                  style={{ display: "block", flexShrink: 0 }}
                />
              )}
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                cursor: "pointer",
                flexShrink: 0,
                border: "none",
                outline: "none",
                backgroundColor: isDark ? "#2D3748" : "#CBD5E0",
                isolation: "isolate",
                position: "relative",
                zIndex: 10,
              }}
              className="flex items-center justify-center lg:hidden"
            >
              {mobileOpen ? (
                <X
                  size={16}
                  color={isDark ? "#FFFFFF" : "#1A202C"}
                  strokeWidth={2}
                  style={{ display: "block", flexShrink: 0 }}
                />
              ) : (
                <Menu
                  size={16}
                  color={isDark ? "#FFFFFF" : "#1A202C"}
                  strokeWidth={2}
                  style={{ display: "block", flexShrink: 0 }}
                />
              )}
            </motion.button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                backgroundColor: isDark ? "#0A0F1E" : "#FFFFFF",
                borderTop: isDark
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "1px solid rgba(0,0,0,0.06)",
                overflow: "hidden",
              }}
              className="lg:hidden"
            >
              <ul className="flex flex-col px-6 py-4 gap-1">
                {navLinks.map((link) => {
                  const id = link.href.replace("#", "");
                  const isActive = activeSection === id;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }}
                        style={{
                          color: isActive
                            ? "#00D4FF"
                            : isDark
                            ? "rgba(255,255,255,0.7)"
                            : "#4B5563",
                          background: isActive
                            ? "rgba(0,212,255,0.08)"
                            : "transparent",
                          display: "block",
                          padding: "10px 12px",
                          borderRadius: 10,
                          fontSize: 14,
                          fontWeight: 500,
                        }}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
