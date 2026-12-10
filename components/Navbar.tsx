"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "INTRO", href: "#intro", id: "intro" },
  { label: "ABOUT", href: "#about", id: "about" },
  { label: "SKILLS", href: "#skills", id: "skills" },
  { label: "WORK", href: "#projects", id: "projects" },
  { label: "JOURNEY", href: "#experience", id: "experience" },
  { label: "RESUME", href: "#resume", id: "resume" },
  { label: "CONTACT", href: "#contact", id: "contact" },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/codewithrituraj" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ritu-raj-sanjay-54939633b/",
  },
  { label: "Instagram", href: "https://www.instagram.com/rituraj_.21" },
  { label: "Email", href: "mailto:riturajsanjay53@gmail.com" },
];

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [activeId, setActiveId] = useState("intro");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between rounded-full border border-white/10 bg-[#0a0a12]/75 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-4"
        >
          {/* Left: Gradient R monogram */}
          <a
            href="#intro"
            onClick={(e) => handleLinkClick(e, "#intro")}
            aria-label="Rituraj — back to top"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-500 font-[family-name:var(--font-display)] text-sm font-bold text-white shadow-[0_0_15px_rgba(124,58,237,0.45)] transition-transform hover:scale-105"
          >
            R
          </a>

          {/* Center: Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`rounded-full px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-all duration-200 ${
                      isActive
                        ? "bg-white/10 text-white shadow-inner"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Command palette + Mobile Menu button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-gray-300 transition-colors hover:border-violet-500/50 hover:text-white"
            >
              <span>⌘K</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-gray-200 transition-colors hover:border-violet-500/50 md:hidden"
            >
              <Menu className="h-3.5 w-3.5" />
              <span>Menu</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen overlay menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#05050a]/95 p-6 backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-500 font-[family-name:var(--font-display)] text-base font-bold text-white">
                R
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 font-mono text-xs text-gray-200"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto">
              <ul className="flex flex-col gap-3">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`block font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight transition-colors ${
                        activeId === item.id
                          ? "text-accent-gradient"
                          : "text-gray-200 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-white/10 pt-5">
              <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-gray-500 uppercase">
                Socials
              </p>
              <div className="flex flex-wrap gap-4">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      social.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="font-mono text-xs text-gray-300 transition-colors hover:text-violet-400"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
