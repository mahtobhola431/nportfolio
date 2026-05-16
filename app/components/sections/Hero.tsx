"use client";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Mail, ArrowDown, Download, ExternalLink, Code } from "lucide-react";

const titles = ["Full Stack Developer", "React Engineer", "Next.js Developer", "Scalable System Builder", "Frontend Architect"];
const techIcons = ["⚛️", "🚀", "🐳", "☁️", "⚡", "🔧", "📦", "🛡️"];

function FloatingIcon({ emoji, x, y, delay }: { emoji: string; x: string; y: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: "backOut" }}
      style={{ left: x, top: y }}
      className="absolute text-2xl md:text-3xl select-none pointer-events-none hidden lg:block"
    >
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 3 + delay, repeat: Infinity, ease: "easeInOut", delay }}
        className="filter drop-shadow-[0_0_8px_rgba(99,102,241,0.4)]"
      >
        {emoji}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const bgX = useTransform(springX, [0, 1], [-20, 20]);
  const bgY = useTransform(springY, [0, 1], [-20, 20]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  // Typewriter effect
  useEffect(() => {
    const current = titles[titleIndex];
    const speed = isDeleting ? 40 : 80;
    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === current) {
        setTimeout(() => setIsDeleting(true), 1800);
        return;
      }
      if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setTitleIndex(i => (i + 1) % titles.length);
        return;
      }
      setDisplayText(isDeleting ? current.slice(0, displayText.length - 1) : current.slice(0, displayText.length + 1));
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const floatingPos = [
    { x: "8%", y: "20%" }, { x: "88%", y: "15%" }, { x: "5%", y: "65%" },
    { x: "92%", y: "60%" }, { x: "12%", y: "82%" }, { x: "82%", y: "80%" },
    { x: "50%", y: "8%" }, { x: "75%", y: "40%" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="home">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] animate-blob" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-[100px] animate-blob animation-delay-2000" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-cyan-600/8 rounded-full blur-[80px] animate-blob animation-delay-4000" />
        </motion.div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating icons */}
      {floatingPos.map((pos, i) => (
        <FloatingIcon key={i} emoji={techIcons[i]} x={pos.x} y={pos.y} delay={i * 0.15 + 1} />
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass border border-indigo-500/20"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-[rgba(240,240,245,0.6)] tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-4 leading-none section-title"
        >
          <span className="text-white">Bhola </span>
          <span className="gradient-text">Mahto</span>
        </motion.h1>

        {/* Animated title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="h-12 flex items-center justify-center mb-6"
        >
          <span className="text-xl md:text-2xl text-[rgba(240,240,245,0.7)]" style={{ fontFamily: 'var(--font-mono)' }}>
            {displayText}
            <span className="inline-block w-0.5 h-6 bg-indigo-400 ml-1 animate-pulse" />
          </span>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-base text-[rgba(240,240,245,0.45)] max-w-xl mx-auto leading-relaxed mb-10"
        >
          Building scalable systems and beautiful interfaces from Mumbai, Maharashtra.
          2 years crafting production-grade software at scale.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50"
          >
            View Work
            <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-7 py-3.5 rounded-2xl glass border border-white/10 text-white font-semibold text-sm hover:border-indigo-500/40 transition-all duration-200"
          >
            Get in Touch
          </motion.a>
          <motion.a
            href="/resume.pdf"
            download
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-5 py-3.5 rounded-2xl glass border border-white/10 text-[rgba(240,240,245,0.6)] text-sm hover:text-white hover:border-white/20 transition-all duration-200"
          >
            <Download size={14} />
            Resume
          </motion.a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex items-center justify-center gap-4"
        >
          {[
            { icon: Code, href: "https://github.com/mahtobhola431", label: "GitHub" },
            { icon: ExternalLink, href: "https://linkedin.com/in/bhola-mahto-39172a192", label: "LinkedIn" },
            { icon: Mail, href: "mailto:bholamahto255@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl glass border border-white/8 flex items-center justify-center text-[rgba(240,240,245,0.5)] hover:text-white hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all duration-200"
              aria-label={label}
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-[rgba(240,240,245,0.3)]"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>Scroll</span>
            <ArrowDown size={14} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
