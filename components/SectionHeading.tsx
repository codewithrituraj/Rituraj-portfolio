"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const SCRAMBLE_CHARS = "*=/{_!#?<>";

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle: string;
}

export function SectionHeading({
  number,
  title,
  subtitle,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();
  const [displayTitle, setDisplayTitle] = useState(title);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    let frame = 0;
    const totalFrames = Math.max(16, title.length * 3);
    let intervalId: ReturnType<typeof setInterval> | null = null;

    intervalId = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * title.length);

      const scrambled = title
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < revealedCount) return char;
          return SCRAMBLE_CHARS[
            Math.floor(Math.random() * SCRAMBLE_CHARS.length)
          ];
        })
        .join("");

      setDisplayTitle(scrambled);

      if (frame >= totalFrames) {
        setDisplayTitle(title);
        if (intervalId) clearInterval(intervalId);
      }
    }, 32);

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isInView, title, prefersReducedMotion]);

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative mb-12 md:mb-16"
    >
      {/* Huge faint ghost number behind the heading */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-[family-name:var(--font-display)] text-7xl font-bold tracking-tighter text-white/[0.035] sm:text-8xl md:text-9xl"
      >
        {number}
      </span>

      <div className="-mt-10 flex items-stretch gap-4 sm:-mt-12 md:-mt-14">
        {/* Thin vertical violet bar */}
        <span
          aria-hidden="true"
          className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-violet-500 via-violet-400 to-blue-500"
        />

        <div>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl md:text-5xl">
            {!isInView || prefersReducedMotion ? title : displayTitle}
          </h2>
          <p className="mt-1.5 font-mono text-xs tracking-[0.22em] text-gray-400 uppercase sm:text-sm">
            {subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
