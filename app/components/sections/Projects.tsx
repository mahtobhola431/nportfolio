"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";
import { projects } from "@/app/lib/data";
import { Code, ExternalLink, ArrowRight } from "lucide-react";


const categories = ["All", "Dashboard", "System", "Backend", "Architecture", "Full Stack", "Real-time"];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group glass rounded-3xl border border-white/5 hover:border-white/10 overflow-hidden transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          style={{ background: `linear-gradient(135deg, ${project.color}20, transparent)` }}
        />
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent" />
        <div className="absolute top-4 right-4 z-20">
          <span
            className="text-xs px-3 py-1 rounded-full font-medium"
            style={{
              background: `${project.color}20`,
              border: `1px solid ${project.color}40`,
              color: project.color,
              fontFamily: 'var(--font-mono)',
            }}
          >
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-white transition-colors">{project.title}</h3>
        <p className="text-sm text-[rgba(240,240,245,0.5)] leading-relaxed mb-4 line-clamp-3">{project.description}</p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map(t => (
            <span key={t} className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-[rgba(240,240,245,0.5)]" style={{ fontFamily: 'var(--font-mono)' }}>
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[rgba(240,240,245,0.5)] hover:text-white transition-colors"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Code size={13} />
            Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs hover:text-white transition-colors"
            style={{ color: project.color, fontFamily: 'var(--font-mono)' }}
          >
            <ExternalLink size={13} />
            Live Demo
          </a>
          <div className="flex-1" />
          <motion.div
            className="w-7 h-7 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: `${project.color}20` }}
          >
            <ArrowRight size={12} style={{ color: project.color }} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-32 px-4 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-[120px]" />
      </div>
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="Projects" title="Selected Work" subtitle="Production-grade projects built with modern technology" />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="px-4 py-2 rounded-xl text-sm transition-all duration-200"
              style={{
                background: filter === cat ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${filter === cat ? "rgba(99,102,241,0.4)" : "rgba(255,255,255,0.06)"}`,
                color: filter === cat ? "#6366f1" : "rgba(240,240,245,0.5)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
