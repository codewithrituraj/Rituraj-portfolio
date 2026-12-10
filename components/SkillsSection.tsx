"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="02"
          title="SKILLS"
          subtitle="[ TECHNICAL PROFICIENCY ]"
        />

        {prefersReducedMotion ? (
          /* Reduced-motion static fallback */
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="glass-card rounded-2xl p-5">
                <p className="mb-3 font-mono text-xs tracking-[0.18em] text-violet-400 uppercase">
                  {cat.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-gray-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* 6-row alternating infinite horizontal marquee */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="space-y-4"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          >
            {skillCategories.map((category) => {
              // Repeat items enough times for seamless 50% translate loop
              const repeated = [
                ...category.items,
                ...category.items,
                ...category.items,
                ...category.items,
              ];

              return (
                <div
                  key={category.id}
                  className="marquee-row relative flex overflow-hidden py-1"
                  aria-label={category.label}
                >
                  <div
                    className={`flex w-max shrink-0 items-center gap-3 ${
                      category.direction === "left"
                        ? "animate-marquee-left"
                        : "animate-marquee-right"
                    }`}
                  >
                    {[...repeated, ...repeated].map((skill, idx) => (
                      <span
                        key={`${category.id}-${idx}`}
                        className="shrink-0 rounded-full border border-white/10 bg-white/[0.025] px-4 py-2 font-mono text-xs tracking-wide text-gray-300 transition-all duration-200 hover:border-violet-500/60 hover:bg-violet-500/10 hover:text-violet-300 sm:text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
