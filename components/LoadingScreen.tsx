"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = setTimeout(() => {
        setProgress(100);
        setIsExiting(true);
        setTimeout(onComplete, 150);
      }, 50);
      return () => clearTimeout(timer);
    }

    let current = 0;
    const interval = setInterval(() => {
      const step = current < 65 ? 5 : current < 90 ? 3 : 2;
      current = Math.min(100, current + step);
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 550);
        }, 220);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {!isExiting ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05050a] px-6"
          aria-label="Loading portfolio"
        >
          <div className="relative inline-block">
            {/* Wavy / clip-path reveal of RITURAJ */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { clipPath: "inset(100% 0% 0% 0%)", y: 18 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { clipPath: "inset(0% 0% 0% 0%)", y: 0 }
              }
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block select-none font-[family-name:var(--font-display)] text-5xl font-extrabold tracking-[0.14em] uppercase sm:text-7xl md:text-8xl lg:text-9xl bg-gradient-to-r from-violet-400 via-violet-500 to-blue-500 bg-clip-text text-transparent">
                RITURAJ
              </span>
            </motion.div>

            {/* Bottom-right mono counter */}
            <div className="mt-2 flex justify-end">
              <span className="font-mono text-xs tracking-[0.2em] text-gray-400">
                loading... {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="loader-exit"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#05050a] px-6"
        >
          <span className="block select-none font-[family-name:var(--font-display)] text-5xl font-extrabold tracking-[0.14em] uppercase sm:text-7xl md:text-8xl lg:text-9xl bg-gradient-to-r from-violet-400 via-violet-500 to-blue-500 bg-clip-text text-transparent">
            RITURAJ
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
