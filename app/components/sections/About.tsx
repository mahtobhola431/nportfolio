"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import SectionHeading from "../ui/SectionHeading";
import { MapPin, Code2, Layers, Zap } from "lucide-react";

const stats = [
  { value: 2, suffix: "+", label: "Years Experience", icon: Zap },
  { value: 200, suffix: "+", label: "LeetCode Problems", icon: Code2 },
  { value: 12, suffix: "+", label: "Projects Built", icon: Layers },
  { value: 25, suffix: "+", label: "Technologies", icon: Code2 },
];

const highlights = [
  "Scalable Frontend Architecture",
  "Dynamic SEO Systems",
  "AWS & Cloud Integrations",
  "Production-Grade APIs",
  "Microservices Design",
  "Performance Optimization",
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section id="about" className="py-32 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="About Me" title="Who I Am" subtitle="A passionate engineer building the future of the web" />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass rounded-3xl p-8 gradient-border relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl" />
              <div className="flex items-center gap-3 mb-6">
                <MapPin size={16} className="text-indigo-400" />
                <span className="text-sm text-[rgba(240,240,245,0.5)]" style={{ fontFamily: 'var(--font-mono)' }}>Mumbai, Maharashtra, India</span>
              </div>
              <p className="text-[rgba(240,240,245,0.75)] leading-[1.9] text-base mb-6">
                I'm a Full Stack Developer with <strong className="text-white">2 years of experience</strong> focused on
                scalable frontend architecture, SEO systems, dashboards, APIs, AWS integrations,
                and production-grade applications.
              </p>
              <p className="text-[rgba(240,240,245,0.6)] leading-[1.9] text-base mb-8">
                Strong expertise in React, Next.js, Redux, Node.js, MongoDB, microservices,
                Redis, Kafka, Docker, and cloud integrations. I've built systems that serve
                hundreds of thousands of users with high reliability.
              </p>

              {/* Highlight tags */}
              <div className="flex flex-wrap gap-2">
                {highlights.map(h => (
                  <span key={h} className="tech-badge">{h}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="space-y-4"
          >
            <div ref={ref} className="grid grid-cols-2 gap-4">
              {stats.map(({ value, suffix, label, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="glass rounded-2xl p-6 border border-white/5 hover:border-indigo-500/20 transition-all duration-300"
                >
                  <Icon size={20} className="text-indigo-400 mb-3" />
                  <div className="text-3xl font-black tracking-tight text-white mb-1">
                    {inView ? <CountUp end={value} duration={2} delay={i * 0.1} /> : "0"}
                    <span className="gradient-text">{suffix}</span>
                  </div>
                  <div className="text-xs text-[rgba(240,240,245,0.4)] tracking-wide" style={{ fontFamily: 'var(--font-mono)' }}>
                    {label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Currently working on */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass rounded-2xl p-6 border border-emerald-500/10"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400 tracking-[0.15em] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>Currently</span>
              </div>
              <p className="text-sm text-[rgba(240,240,245,0.6)]">
                Building scalable full-stack applications at GlamGuider — focusing on performance, SEO systems, and distributed backend architecture.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
