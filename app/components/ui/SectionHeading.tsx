"use client";
import { motion } from "framer-motion";

interface Props {
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ label, title, subtitle }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="text-center mb-16"
    >
      <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
        <span className="text-xs text-indigo-400 tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>{label}</span>
      </div>
      <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4 section-title">{title}</h2>
      {subtitle && <p className="text-[rgba(240,240,245,0.5)] max-w-xl mx-auto text-base leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
}
