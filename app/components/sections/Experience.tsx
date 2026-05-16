"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";
import { experience } from "@/app/lib/data";
import { ChevronDown, MapPin, Calendar, Briefcase } from "lucide-react";

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="py-32 px-4 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-violet-600/5 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-4xl mx-auto">
        <SectionHeading label="Experience" title="Work History" subtitle="Where I've applied my skills in production" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/60 via-violet-500/40 to-transparent hidden md:block" />

          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative md:pl-20 mb-6"
            >
              {/* Timeline dot */}
              <div className="absolute left-5 top-8 w-6 h-6 rounded-full bg-indigo-500/20 border-2 border-indigo-500 hidden md:flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              </div>

              <div
                className="glass rounded-3xl p-8 border border-white/5 hover:border-indigo-500/20 transition-all duration-300 cursor-pointer"
                onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400" style={{ fontFamily: 'var(--font-mono)' }}>
                        {exp.type}
                      </span>
                      <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" style={{ fontFamily: 'var(--font-mono)' }}>
                        {exp.duration}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                    <p className="gradient-text font-semibold text-base mb-3">{exp.company}</p>
                    <div className="flex items-center gap-4 text-xs text-[rgba(240,240,245,0.4)]" style={{ fontFamily: 'var(--font-mono)' }}>
                      <span className="flex items-center gap-1.5"><Calendar size={12} />{exp.period}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={12} />{exp.location}</span>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expanded === exp.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 text-[rgba(240,240,245,0.4)]"
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {expanded === exp.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 pt-6 border-t border-white/5">
                        <ul className="space-y-3 mb-6">
                          {exp.highlights.map((h, j) => (
                            <motion.li
                              key={j}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: j * 0.05 }}
                              className="flex items-start gap-3 text-sm text-[rgba(240,240,245,0.65)] leading-relaxed"
                            >
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                              {h}
                            </motion.li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {exp.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
