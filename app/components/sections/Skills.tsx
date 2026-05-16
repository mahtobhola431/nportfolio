"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";
import { skills } from "@/app/lib/data";

const categories = [
  { key: "frontend", label: "Frontend", color: "#6366f1" },
  { key: "backend", label: "Backend", color: "#06b6d4" },
  { key: "devops", label: "DevOps", color: "#8b5cf6" },
  { key: "programming", label: "Languages", color: "#10b981" },
];

type SkillKey = keyof typeof skills;

function SkillBar({ name, level, color, index }: { name: string; level: number; color: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-[rgba(240,240,245,0.8)] font-medium">{name}</span>
        <span className="text-xs text-[rgba(240,240,245,0.4)]" style={{ fontFamily: 'var(--font-mono)' }}>{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 1, delay: index * 0.05 + 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full relative"
          style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
        >
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState<SkillKey>("frontend");
  const current = categories.find(c => c.key === active)!;

  return (
    <section id="skills" className="py-32 px-4 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-5xl mx-auto">
        <SectionHeading label="Skills" title="Technical Expertise" subtitle="Technologies I use to build production-grade systems" />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <motion.button
              key={cat.key}
              onClick={() => setActive(cat.key as SkillKey)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-6 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300"
              style={{
                background: active === cat.key ? `${cat.color}15` : "rgba(255,255,255,0.03)",
                border: `1px solid ${active === cat.key ? cat.color + "40" : "rgba(255,255,255,0.06)"}`,
                color: active === cat.key ? cat.color : "rgba(240,240,245,0.5)",
              }}
            >
              {active === cat.key && (
                <motion.div
                  layoutId="active-tab"
                  className="absolute inset-0 rounded-2xl"
                  style={{ background: `${cat.color}08` }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </motion.button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Skills list */}
          <div className="glass rounded-3xl p-8 border border-white/5">
            <h3 className="text-sm text-[rgba(240,240,245,0.4)] mb-6 tracking-[0.15em] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
              {current.label} Skills
            </h3>
            <div className="space-y-5">
              <AnimatePresence mode="wait">
                <motion.div key={active} className="space-y-5">
                  {(skills[active] as Array<{name: string; level: number}>).map((skill, i) => (
                    <SkillBar key={skill.name} {...skill} color={current.color} index={i} />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Skills orbit / visual */}
          <div className="glass rounded-3xl p-8 border border-white/5 flex items-center justify-center relative overflow-hidden min-h-[300px]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="absolute w-48 h-48 rounded-full border border-dashed opacity-10 animate-spin-slow"
                style={{ borderColor: current.color }}
              />
              <div
                className="absolute w-72 h-72 rounded-full border border-dashed opacity-5"
                style={{ borderColor: current.color, animationDirection: "reverse", animation: "spin 30s linear infinite reverse" }}
              />
            </div>
            <div className="relative z-10 text-center">
              <div
                className="text-6xl font-black mb-3 tracking-tight"
                style={{ color: current.color, textShadow: `0 0 40px ${current.color}40` }}
              >
                {(skills[active] as Array<{name: string; level: number}>).length}
              </div>
              <div className="text-sm text-[rgba(240,240,245,0.5)] mb-6" style={{ fontFamily: 'var(--font-mono)' }}>
                {current.label} Technologies
              </div>
              <div className="flex flex-wrap gap-2 justify-center max-w-xs">
                {(skills[active] as Array<{name: string; level: number}>).map(s => (
                  <span
                    key={s.name}
                    className="text-xs px-3 py-1 rounded-full transition-all duration-200 hover:scale-105"
                    style={{
                      background: `${current.color}10`,
                      border: `1px solid ${current.color}25`,
                      color: current.color,
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* All tech as pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 glass rounded-3xl p-6 border border-white/5"
        >
          <p className="text-xs text-[rgba(240,240,245,0.3)] mb-4 tracking-[0.2em] uppercase text-center" style={{ fontFamily: 'var(--font-mono)' }}>
            Also proficient in
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {["JavaScript", "TypeScript", "Python", "C++", "SQL", "GraphQL", "REST APIs", "WebSockets", "Prisma", "Mongoose", "JWT", "OAuth", "Nginx", "Linux", "Git"].map(t => (
              <span key={t} className="tech-badge">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
