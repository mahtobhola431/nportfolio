"use client";
import { motion } from "framer-motion";
import { personalInfo } from "@/app/lib/data";

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-xl font-black tracking-tighter gradient-text mb-1" style={{ fontFamily: 'var(--font-display)' }}>
            Bhola Mahto
          </div>
          <div className="text-xs text-[rgba(240,240,245,0.3)]" style={{ fontFamily: 'var(--font-mono)' }}>
            Full Stack Developer · Mumbai
          </div>
        </div>
        <div className="text-xs text-[rgba(240,240,245,0.25)] text-center" style={{ fontFamily: 'var(--font-mono)' }}>
          Designed & Built with ❤️ by Bhola Mahto · {new Date().getFullYear()}
        </div>
        <div className="flex items-center gap-4">
          <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-[rgba(240,240,245,0.4)] hover:text-white transition-colors" style={{ fontFamily: 'var(--font-mono)' }}>
            GitHub
          </a>
          <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-[rgba(240,240,245,0.4)] hover:text-white transition-colors" style={{ fontFamily: 'var(--font-mono)' }}>
            LinkedIn
          </a>
          <a href={`mailto:${personalInfo.email}`} className="text-xs text-[rgba(240,240,245,0.4)] hover:text-white transition-colors" style={{ fontFamily: 'var(--font-mono)' }}>
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
