"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Compass,
  FileText,
  Gamepad2,
  Mail,
  Sparkles,
  Terminal,
  User,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

interface CommandItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSnakeGame: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onOpenSnakeGame,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(() => {
    const scrollTo = (id: string) => {
      onClose();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    };

    const openExternal = (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      {
        id: "about",
        label: "Go to About",
        icon: User,
        action: () => scrollTo("about"),
      },
      {
        id: "skills",
        label: "Go to Skills",
        icon: Sparkles,
        action: () => scrollTo("skills"),
      },
      {
        id: "projects",
        label: "Go to Projects",
        icon: Briefcase,
        action: () => scrollTo("projects"),
      },
      {
        id: "journey",
        label: "Go to Journey",
        icon: Compass,
        action: () => scrollTo("experience"),
      },
      {
        id: "resume",
        label: "Go to Resume",
        icon: FileText,
        action: () => scrollTo("resume"),
      },
      {
        id: "contact",
        label: "Contact Me",
        icon: Mail,
        action: () => scrollTo("contact"),
      },
      {
        id: "github",
        label: "GitHub Profile",
        icon: GithubIcon,
        action: () => openExternal("https://github.com/codewithrituraj"),
      },
      {
        id: "linkedin",
        label: "LinkedIn Profile",
        icon: LinkedinIcon,
        action: () =>
          openExternal(
            "https://www.linkedin.com/in/ritu-raj-sanjay-54939633b/"
          ),
      },
      {
        id: "snake",
        label: "Play Cyber Snake Game",
        icon: Gamepad2,
        action: () => {
          onClose();
          onOpenSnakeGame();
        },
      },
    ];
  }, [onClose, onOpenSnakeGame]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.label.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      setQuery("");
      setActiveIndex(0);
      inputRef.current?.focus();
    }, 10);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (filtered.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex(
          (prev) => (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        filtered[activeIndex]?.action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-md sm:pt-32"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a14]/95 shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Terminal className="h-4 w-4 shrink-0 text-violet-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command or search..."
                className="w-full bg-transparent font-mono text-sm text-white placeholder:text-gray-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Command list */}
            <ul className="max-h-80 overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <li className="px-4 py-8 text-center font-mono text-xs text-gray-500">
                  No matching commands.
                </li>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`relative flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                          isActive
                            ? "bg-violet-500/15 text-white"
                            : "text-gray-300 hover:bg-white/[0.04]"
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute top-1 bottom-1 left-0 w-[3px] rounded-r bg-violet-500"
                          />
                        )}
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? "text-violet-400" : "text-gray-500"
                          }`}
                        />
                        <span className="font-mono text-xs sm:text-sm">
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>

            {/* Footer hint */}
            <div className="border-t border-white/10 bg-white/[0.02] px-4 py-2.5">
              <p className="font-mono text-[11px] text-gray-500">
                Use ↑ ↓ to navigate · ESC to close
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
