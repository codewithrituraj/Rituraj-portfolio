"use client";

import { Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./BrandIcons";

const FOOTER_SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/codewithrituraj",
    icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ritu-raj-sanjay-54939633b/",
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rituraj_.21",
    icon: InstagramIcon,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:riturajsanjay53@gmail.com",
    icon: Mail,
    external: false,
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05050a]/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
        <p className="font-mono text-xs text-gray-500">© 2026 Rituraj</p>

        <div className="flex items-center gap-3">
          {FOOTER_SOCIALS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-gray-400 transition-colors hover:border-violet-500/50 hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            );
          })}
        </div>

        <p className="font-mono text-xs text-gray-500">
          Built with Next.js &amp; ♥
        </p>
      </div>
    </footer>
  );
}
