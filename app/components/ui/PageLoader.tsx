"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(() => setLoading(false), 400); return 100; }
        return p + Math.random() * 15;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050508]"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="text-5xl font-black tracking-tighter gradient-text mb-2" style={{ fontFamily: 'var(--font-display)' }}>BM</div>
            <div className="text-xs text-[rgba(240,240,245,0.4)] mb-8 tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
              Portfolio Loading
            </div>
            <div className="w-48 h-[1px] bg-[rgba(255,255,255,0.06)] relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 to-cyan-500"
                initial={{ width: "0%" }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <div className="mt-3 text-[10px] text-[rgba(240,240,245,0.3)]" style={{ fontFamily: 'var(--font-mono)' }}>
              {Math.floor(Math.min(progress, 100))}%
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
