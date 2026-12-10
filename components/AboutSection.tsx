"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: 4, suffix: "+", label: "PROJECTS BUILT" },
  { value: 2, suffix: "", label: "AI CODING AGENTS" },
  { value: 15, suffix: "+", label: "TOOLS & TECHNOLOGIES" },
  { value: 2030, suffix: "", label: "GRADUATING" },
];

const CURRENTLY_LEARNING = [
  "Full-Stack Web Development",
  "Python & JavaScript",
  "Data Structures & Algorithms",
  "Artificial Intelligence & Machine Learning",
  "AI-Assisted Development & Agentic Coding",
  "Git, GitHub & Developer Tools",
  "Generative AI & Agentic AI",
];

const CORE_STRENGTHS = [
  "AI-powered coding workflows",
  "Coding agents: OpenAI Codex & Google Antigravity",
  "AI-assisted debugging and development",
  "Turning ideas into functional software products",
];

const OPEN_TO = [
  "Software Development Internships",
  "AI/ML Internship Opportunities",
  "Freelance Development Projects",
  "Hackathons & Collaborations",
];

function CountUpNumber({
  target,
  suffix,
  active,
  reducedMotion,
}: {
  target: number;
  suffix: string;
  active: boolean;
  reducedMotion: boolean | null;
}) {
  const [count, setCount] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (!active) return;
    if (reducedMotion) {
      setCount(target);
      return;
    }

    const duration = target > 100 ? 1100 : 800;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, reducedMotion]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-60px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="01"
          title="ABOUT ME"
          subtitle="[ WHO I AM & WHAT I DO ]"
        />

        {/* Stats Row */}
        <motion.div
          ref={statsRef}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-5 sm:p-6 hover:-translate-y-0.5"
            >
              <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                <CountUpNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  active={statsInView}
                  reducedMotion={prefersReducedMotion}
                />
              </div>
              <p className="mt-2 font-mono text-[11px] tracking-[0.18em] text-gray-400 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Two-column area */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
              <span className="block text-white">Building robust solutions</span>
              <span className="block text-gray-400">
                with precision and purpose.
              </span>
            </h3>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-gray-400 sm:text-base">
              <p>
                I&apos;m a Computer Science Engineering student specializing in
                Artificial Intelligence and Machine Learning at S-VYASA ×
                Intellipaat School of Technology. I&apos;m passionate about
                software development, AI-powered applications, and turning
                innovative ideas into practical solutions.
              </p>
              <p>
                One of my key strengths is leveraging AI-powered coding agents
                and development tools like OpenAI Codex and Google Antigravity
                to plan, build, debug, and develop real-world software
                solutions. I enjoy combining my programming knowledge with AI
                tools to accelerate development, solve complex problems, and
                bring ideas to life.
              </p>
              <p>
                I&apos;m continuously exploring emerging technologies, building
                practical projects, and improving my engineering skills. My goal
                is to become a skilled Software Engineer capable of building
                scalable applications and intelligent systems.
              </p>
            </div>
          </motion.div>

          {/* Right column: 3 stacked cards */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Education */}
            <div className="glass-card rounded-2xl p-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-gray-500 uppercase">
                EDUCATION
              </p>
              <h4 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                B.Tech in Computer Science Engineering (AI &amp; ML)
              </h4>
              <p className="mt-1 text-sm text-gray-400">
                S-VYASA × Intellipaat School of Technology
              </p>
              <p className="mt-2 font-mono text-xs text-violet-400">
                2026 — 2030
              </p>
            </div>

            {/* Currently Learning */}
            <div className="glass-card rounded-2xl p-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-gray-500 uppercase">
                CURRENTLY LEARNING
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CURRENTLY_LEARNING.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Strength */}
            <div className="glass-card rounded-2xl p-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-gray-500 uppercase">
                CORE STRENGTH
              </p>
              <ul className="mt-3 space-y-2.5">
                {CORE_STRENGTHS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-gray-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Full-width Open To card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="glass-card mt-6 rounded-2xl p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-xs tracking-[0.18em] text-gray-300 uppercase">
                OPEN TO
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {OPEN_TO.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-gray-300 transition-colors hover:border-violet-500/50 hover:text-violet-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
