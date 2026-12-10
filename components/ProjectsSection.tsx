"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { projects } from "@/data/projects";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="03"
          title="PROJECTS"
          subtitle="[ SELECTED WORKS ]"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card group flex flex-col justify-between rounded-2xl p-6 sm:p-8 hover:-translate-y-1"
            >
              <div>
                {/* Top bar: mono index + GitHub / external icons */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase">
                    <span className="text-violet-400">{project.index}</span>
                    <span className="text-gray-600">/</span>
                    <span className="text-gray-400">{project.code}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-400 transition-colors hover:border-violet-500/50 hover:text-white"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={project.liveUrl ?? project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-400 transition-colors hover:border-violet-500/50 hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Title & category */}
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white transition-colors group-hover:text-violet-200">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[11px] tracking-wider text-gray-500">
                    {project.category}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  {project.description}
                </p>
              </div>

              {/* Tech tags */}
              {project.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
