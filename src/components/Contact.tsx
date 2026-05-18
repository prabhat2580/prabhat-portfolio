import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { personalInfo } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";

interface Toast {
  type: "success" | "error";
  message: string;
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  // Local state: form fields, loading, toast
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const errs: Partial<FormState> = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Invalid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const showToast = (t: Toast) => {
    setToast(t);
    setTimeout(() => setToast(null), 4500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await fetch("https://formspree.io/f/xjgzvzjy", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setForm({ name: "", email: "", message: "" });
        setErrors({});
        showToast({ type: "success", message: "Message sent successfully 🚀" });
      } else {
        throw new Error("Failed");
      }
    } catch {
      showToast({ type: "error", message: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className={`relative py-24 lg:py-32 overflow-hidden ${
        isDark ? "bg-[#0A0F1E]" : "bg-[#F0F4FF]"
      }`}
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-[100px]"
          style={{ background: "rgba(0,212,255,0.06)" }}
        />
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full blur-[100px]"
          style={{ background: "rgba(124,58,237,0.06)" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            className="text-sm font-mono font-medium tracking-widest uppercase text-cyan-400 mb-3"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight ${
              isDark ? "text-white" : "text-[#1E2530]"
            }`}
          >
            Let's{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Connect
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
            Have a project in mind or want to discuss opportunities? I'd love to hear
            from you.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-6"
          >
            {[
              {
                icon: <Mail className="w-5 h-5" />,
                label: "Email",
                value: personalInfo.email,
                href: `mailto:${personalInfo.email}`,
                color: "#00D4FF",
              },
              {
                icon: <Phone className="w-5 h-5" />,
                label: "Phone",
                value: `+91 ${personalInfo.phone}`,
                href: `tel:${personalInfo.phone}`,
                color: "#7C3AED",
              },
              {
                icon: <MapPin className="w-5 h-5" />,
                label: "Location",
                value: personalInfo.location,
                href: "#",
                color: "#10D9A0",
              },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ x: 4 }}
                className={`flex items-center gap-4 p-5 rounded-2xl border transition-all group ${
                  isDark
                    ? "bg-[#1C2333]/60 border-white/5 hover:border-white/10"
                    : "bg-white/70 border-black/5 hover:border-black/10"
                }`}
                style={{ backdropFilter: "blur(20px)", textDecoration: "none" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: `${item.color}15`,
                    border: `1px solid ${item.color}25`,
                    color: item.color,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <p
                    className={`text-xs font-mono mb-0.5 ${
                      isDark ? "text-white/35" : "text-gray-400"
                    }`}
                  >
                    {item.label}
                  </p>
                  <p
                    className={`text-sm font-semibold break-all ${
                      isDark ? "text-white/80" : "text-gray-800"
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Social Links */}
            <div
              className={`p-5 rounded-2xl border ${
                isDark
                  ? "bg-[#1C2333]/60 border-white/5"
                  : "bg-white/70 border-black/5"
              }`}
              style={{ backdropFilter: "blur(20px)" }}
            >
              <p
                className={`text-xs font-mono mb-4 ${
                  isDark ? "text-white/35" : "text-gray-400"
                }`}
              >
                FIND ME ON
              </p>
              <div className="flex items-center gap-3">
                {[
                  {
                    href: personalInfo.linkedin,
                    icon: <Linkedin className="w-5 h-5" />,
                    label: "LinkedIn",
                    color: "#0A66C2",
                  },
                  {
                    href: personalInfo.github,
                    icon: <Github className="w-5 h-5" />,
                    label: "GitHub",
                    color: isDark ? "#fff" : "#24292e",
                  },
                  {
                    href: `mailto:${personalInfo.email}`,
                    icon: <Mail className="w-5 h-5" />,
                    label: "Email",
                    color: "#00D4FF",
                  },
                ].map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={s.label}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all ${
                      isDark
                        ? "bg-white/5 border-white/5 hover:border-white/15"
                        : "bg-black/5 border-black/5 hover:border-black/15"
                    }`}
                    style={{ color: s.color }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className={`p-8 rounded-2xl border ${
                isDark
                  ? "bg-[#1C2333]/60 border-white/5"
                  : "bg-white/80 border-black/5"
              }`}
              style={{ backdropFilter: "blur(20px)" }}
            >
              <h3
                className={`text-xl font-bold mb-6 ${
                  isDark ? "text-white" : "text-[#1E2530]"
                }`}
              >
                Send a Message
              </h3>

              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className={`block text-sm font-medium mb-1.5 ${
                      isDark ? "text-white/60" : "text-gray-600"
                    }`}
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border ${
                      errors.name
                        ? "border-red-500/50"
                        : isDark
                        ? "border-white/8 bg-white/5 text-white placeholder:text-white/25 focus:border-cyan-500/50"
                        : "border-black/8 bg-black/3 text-gray-900 placeholder:text-gray-400 focus:border-cyan-500/50"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className={`block text-sm font-medium mb-1.5 ${
                      isDark ? "text-white/60" : "text-gray-600"
                    }`}
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border ${
                      errors.email
                        ? "border-red-500/50"
                        : isDark
                        ? "border-white/8 bg-white/5 text-white placeholder:text-white/25 focus:border-cyan-500/50"
                        : "border-black/8 bg-black/3 text-gray-900 placeholder:text-gray-400 focus:border-cyan-500/50"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className={`block text-sm font-medium mb-1.5 ${
                      isDark ? "text-white/60" : "text-gray-600"
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or inquiry..."
                    className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border resize-none ${
                      errors.message
                        ? "border-red-500/50"
                        : isDark
                        ? "border-white/8 bg-white/5 text-white placeholder:text-white/25 focus:border-cyan-500/50"
                        : "border-black/8 bg-black/3 text-gray-900 placeholder:text-gray-400 focus:border-cyan-500/50"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={
                    !loading
                      ? { scale: 1.02, boxShadow: "0 0 28px rgba(0,212,255,0.35)" }
                      : {}
                  }
                  whileTap={!loading ? { scale: 0.98 } : {}}
                  className="w-full py-3.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-70 transition-opacity"
                  style={{ background: "linear-gradient(135deg, #00D4FF, #7C3AED)" }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl border shadow-2xl max-w-xs ${
              isDark
                ? "bg-[#1C2333]/95 border-white/10"
                : "bg-white/95 border-black/10"
            }`}
            style={{
              backdropFilter: "blur(20px)",
              borderLeft: `3px solid ${
                toast.type === "success" ? "#10D9A0" : "#F43F5E"
              }`,
            }}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            )}
            <p
              className={`text-sm font-medium ${
                isDark ? "text-white/90" : "text-gray-800"
              }`}
            >
              {toast.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
