"use client";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { achievements } from "@/app/lib/data";
import { Code2, Award, Server, Layers, Trophy, Star } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  code: Code2, award: Award, server: Server, layers: Layers,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-32 px-4 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/3 rounded-full blur-[150px]" />
      </div>
      <div className="max-w-5xl mx-auto">
        <SectionHeading label="Achievements" title="Milestones" subtitle="Certifications, achievements, and continuous learning" />

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon] || Trophy;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ scale: 1.02, y: -3 }}
                className="group glass rounded-3xl p-7 border border-white/5 hover:border-white/10 transition-all duration-300 relative overflow-hidden"
              >
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: item.color + "15" }}
                />
                <div className="flex items-start gap-4 relative z-10">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: item.color + "15", border: `1px solid ${item.color}25` }}
                  >
                    <Icon size={20} style={{ color: item.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-base font-bold text-white">{item.title}</h3>
                      <span
                        className="text-[10px] px-2.5 py-0.5 rounded-full font-medium"
                        style={{
                          background: item.color + "15",
                          border: `1px solid ${item.color}25`,
                          color: item.color,
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-sm text-[rgba(240,240,245,0.5)] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* LeetCode stats highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 glass rounded-3xl p-8 border border-indigo-500/10 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-cyan-500/5" />
          <div className="relative z-10">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
            <div className="text-5xl font-black gradient-text mb-2">200+</div>
            <div className="text-lg font-semibold text-white mb-2">LeetCode Problems Solved</div>
            <p className="text-sm text-[rgba(240,240,245,0.4)] max-w-md mx-auto">
              Consistent practice covering arrays, trees, graphs, dynamic programming, and system design patterns
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
