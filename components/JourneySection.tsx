"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { journeyEntries } from "@/data/journey";
import { SectionHeading } from "./SectionHeading";

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="04"
          title="JOURNEY"
          subtitle="[ MY STORY SO FAR ]"
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl">
          {/* Background vertical track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-linked gradient fill line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : lineScaleY,
              transformOrigin: "top",
            }}
            className="absolute top-2 bottom-2 left-4 w-[2px] bg-gradient-to-b from-teal-400 via-blue-500 to-violet-500 shadow-[0_0_12px_rgba(124,58,237,0.6)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-12">
            {journeyEntries.map((entry, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <motion.div
                  key={`${entry.year}-${entry.title}`}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="relative flex items-start md:items-center"
                >
                  {/* Glowing node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-4 z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border border-violet-400 bg-[#05050a] shadow-[0_0_14px_rgba(124,58,237,0.85)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                  </div>

                  {/* Card wrapper: alternating left/right on desktop, single column on mobile */}
                  <div
                    className={`w-full pl-11 md:w-1/2 md:pl-0 ${
                      isLeft ? "md:pr-10" : "md:ml-auto md:pl-10"
                    }`}
                  >
                    <div className="glass-card rounded-2xl p-6 hover:-translate-y-0.5">
                      <span className="font-mono text-xs font-medium tracking-[0.18em] text-violet-400">
                        {entry.year}
                      </span>
                      <h3
                        className={`mt-2 font-[family-name:var(--font-display)] text-lg font-semibold sm:text-xl ${
                          entry.isLatest ? "text-violet-400" : "text-white"
                        }`}
                      >
                        {entry.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-400">
                        {entry.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
