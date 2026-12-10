"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function ResumeSection() {
  const prefersReducedMotion = useReducedMotion();
  const [hasResume, setHasResume] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/resume.pdf", { method: "HEAD" })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get("content-type") ?? "";
        setHasResume(res.ok && contentType.includes("pdf"));
      })
      .catch(() => {
        if (active) setHasResume(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="05"
          title="RESUME"
          subtitle="[ MY RESUME ]"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="glass-card rounded-2xl p-6 sm:p-8 md:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left column */}
            <div className="lg:col-span-5">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                Curriculum Vitae
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-base">
                Want the full picture? Download my resume or preview it here.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/resume.pdf"
                  download="Rituraj_Resume.pdf"
                  className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-white uppercase shadow-[0_0_24px_rgba(124,58,237,0.4)] transition-all hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(124,58,237,0.6)] ${
                    hasResume === false ? "pointer-events-none opacity-50" : ""
                  }`}
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-gray-200 uppercase transition-all hover:border-violet-500/50 hover:bg-white/[0.06] hover:text-white ${
                    hasResume === false ? "pointer-events-none opacity-50" : ""
                  }`}
                >
                  <ExternalLink className="h-4 w-4 text-violet-400" />
                  <span>Open in New Tab</span>
                </a>
              </div>
            </div>

            {/* Right column: Terminal-style PDF preview frame */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#08080f]">
                {/* Terminal header bar */}
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-gray-400 uppercase">
                    RESUME.PDF
                  </span>
                  <div className="w-10" />
                </div>

                {/* Preview area */}
                <div className="h-[340px] w-full sm:h-[400px]">
                  {hasResume === true ? (
                    <iframe
                      src="/resume.pdf#toolbar=0"
                      title="Rituraj Resume Preview"
                      className="h-full w-full border-0 bg-[#0c0c14]"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                        <FileText className="h-7 w-7" />
                      </div>
                      <p className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                        Resume coming soon
                      </p>
                      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-gray-400">
                        Drop your PDF at{" "}
                        <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-violet-300">
                          public/resume.pdf
                        </code>{" "}
                        to enable live preview and one-click download.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
