"use client";

import { useEffect, useState } from "react";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { JourneySection } from "@/components/JourneySection";
import { ResumeSection } from "@/components/ResumeSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { SnakeGameModal } from "@/components/SnakeGameModal";

export default function HomePage() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [snakeOpen, setSnakeOpen] = useState(false);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#05050a] text-white">
      <BackgroundEffects />

      {!loaderDone && <LoadingScreen onComplete={() => setLoaderDone(true)} />}

      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />

      <main className="relative z-10">
        <HeroSection ready={loaderDone} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <ResumeSection />
        <ContactSection />
      </main>

      <Footer />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenSnakeGame={() => setSnakeOpen(true)}
      />

      <SnakeGameModal
        isOpen={snakeOpen}
        onClose={() => setSnakeOpen(false)}
      />
    </div>
  );
}
