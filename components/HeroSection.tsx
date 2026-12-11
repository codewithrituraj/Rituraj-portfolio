"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";

const ROTATING_PHRASES = [
  "AI-powered solutions",
  "agentic workflows",
  "full-stack projects",
  "real-world products",
];

interface HeroSectionProps {
  ready: boolean;
}

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const [particlesDone, setParticlesDone] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Rotate headline phrase every 2.5s
  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Desktop canvas particle assembly for /rituraj.jpg
  useEffect(() => {
    if (!ready || imageFailed) return;
    if (prefersReducedMotion) {
      const raf = requestAnimationFrame(() => setParticlesDone(true));
      return () => cancelAnimationFrame(raf);
    }

    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      const raf = requestAnimationFrame(() => setParticlesDone(true));
      return () => cancelAnimationFrame(raf);
    }

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setParticlesDone(true);
      return;
    }

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const img = new Image();
    img.src = "/rituraj.jpg";

    let rafId = 0;
    let cancelled = false;

    img.onload = () => {
      if (cancelled) return;

      const width = container.clientWidth || 420;
      const height = container.clientHeight || 520;
      canvas.width = width;
      canvas.height = height;

      // Sample image onto an offscreen canvas at reduced grid for performance
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) {
        setParticlesDone(true);
        return;
      }

      const scale = Math.max(width / img.width, height / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const dx = (width - drawW) / 2;
      const dy = height - drawH;
      offCtx.drawImage(img, dx, dy, drawW, drawH);

      const imgData = offCtx.getImageData(0, 0, width, height).data;
      const particles: Particle[] = [];
      const gap = 8; // Limits particle count for 60fps performance
      const cx = width / 2;
      const cy = height / 2;

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const idx = (y * width + x) * 4;
          const a = imgData[idx + 3];
          const lum =
            (imgData[idx] * 0.299 +
              imgData[idx + 1] * 0.587 +
              imgData[idx + 2] * 0.114) /
            255;

          if (a > 60 && lum > 0.12) {
            const angle = Math.random() * Math.PI * 2;
            const radius = 120 + Math.random() * 240;
            particles.push({
              x: cx + Math.cos(angle) * radius,
              y: cy + Math.sin(angle) * radius,
              tx: x,
              ty: y,
              vx: 0,
              vy: 0,
              alpha: Math.min(1, lum * 0.95),
              size: lum > 0.55 ? 2 : 1.5,
            });
          }
        }
      }

      const startTime = performance.now();
      const duration = 1550;

      const animate = (now: number) => {
        if (cancelled) return;
        if (!isVisible) {
          rafId = requestAnimationFrame(animate);
          return;
        }

        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);

        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dxp = p.tx - p.x;
          const dyp = p.ty - p.y;
          p.vx = p.vx * 0.72 + dxp * 0.14;
          p.vy = p.vy * 0.72 + dyp * 0.14;
          p.x += p.vx;
          p.y += p.vy;

          ctx.fillStyle = `rgba(236, 232, 255, ${p.alpha * (1 - t * 0.35)})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }

        if (t < 1) {
          rafId = requestAnimationFrame(animate);
        } else {
          ctx.clearRect(0, 0, width, height);
          setParticlesDone(true);
        }
      };

      rafId = requestAnimationFrame(animate);
    };

    img.onerror = () => {
      if (!cancelled) {
        setImageFailed(true);
        setParticlesDone(true);
      }
    };

    return () => {
      cancelled = true;
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [ready, imageFailed, prefersReducedMotion]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="intro"
      className="relative flex min-h-screen items-center pt-24 pb-12 lg:pt-20 lg:pb-0"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <p className="mb-3 font-mono text-xs tracking-[0.26em] text-violet-400 uppercase sm:text-sm">
            HI, I&apos;M
          </p>

          <h1 className="font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
            Rituraj
          </h1>

          <div className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[2.6rem]">
            <span className="block text-gray-400">building web apps &amp;</span>
            <div className="relative mt-1 min-h-[1.3em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_PHRASES[phraseIndex]}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -14 }
                  }
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="text-accent-gradient block"
                >
                  {ROTATING_PHRASES[phraseIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-6 max-w-[520px] text-sm leading-relaxed text-gray-400 sm:text-base">
            Building Web Applications &amp; AI-Powered Solutions. I&apos;m a
            B.Tech Computer Science Engineering student specializing in AI/ML at
            S-VYASA × Intellipaat School of Technology. I enjoy turning ideas
            into real-world products by combining software development,
            artificial intelligence, and problem-solving. I&apos;m passionate
            about building impactful solutions and continuously exploring new
            technologies.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-mono text-xs font-medium tracking-wider text-white uppercase shadow-[0_0_28px_rgba(124,58,237,0.45)] transition-all hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(124,58,237,0.65)] active:scale-[0.98]"
            >
              <span>View Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("resume")}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 font-mono text-xs font-medium tracking-wider text-gray-200 uppercase transition-all hover:border-violet-500/50 hover:bg-white/[0.06] hover:text-white"
            >
              <FileText className="h-4 w-4 text-violet-400" />
              <span>View Resume</span>
            </button>
          </div>
        </motion.div>

        {/* Right column: Photo with violet radial glow + particle assembly */}
        <div className="relative flex items-end justify-center lg:col-span-5 lg:justify-end">
          <div
            ref={containerRef}
            className="relative h-[380px] w-full max-w-[400px] sm:h-[460px] lg:h-[540px]"
          >
            {/* Violet radial glow behind head & shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-10 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full opacity-55 blur-[95px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(124,58,237,0.7) 0%, rgba(59,130,246,0.3) 55%, transparent 75%)",
              }}
            />

            {/* Particle assembly canvas (desktop) */}
            {!particlesDone && !imageFailed && (
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full md:block"
              />
            )}

            {/* Grayscale photo or fallback silhouette */}
            {!imageFailed ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: particlesDone ? 1 : 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative z-10 h-full w-full overflow-hidden"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 85% 88% at 50% 48%, black 55%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 85% 88% at 50% 48%, black 55%, transparent 100%)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/rituraj.jpg"
                  alt="Rituraj portrait"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-top grayscale contrast-110"
                />
                {/* Bottom fade into #05050a */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05050a] via-[#05050a]/70 to-transparent"
                />
              </motion.div>
            ) : (
              <div className="relative z-10 flex h-full w-full items-end justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
                <svg
                  viewBox="0 0 240 280"
                  className="h-[88%] w-auto text-white/15"
                  fill="currentColor"
                  aria-label="Portrait placeholder"
                >
                  <circle cx="120" cy="84" r="44" />
                  <path d="M40 260c0-48 36-82 80-82s80 34 80 82H40z" />
                </svg>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#05050a] to-transparent" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
