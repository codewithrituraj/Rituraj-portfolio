export interface JourneyEntry {
  year: string;
  title: string;
  description: string;
  isLatest?: boolean;
}

export const journeyEntries: JourneyEntry[] = [
  {
    year: "2022",
    title: "Building My Foundation",
    description:
      "Completed secondary education (Class 10) and developed an interest in technology, computers, and problem-solving.",
  },
  {
    year: "2024",
    title: "Exploring Technology",
    description:
      "Completed higher secondary education (Class 12) and started exploring computer science and future opportunities in software development.",
  },
  {
    year: "2026",
    title: "Beginning My Engineering Journey",
    description:
      "Started B.Tech in Computer Science Engineering (AI & ML) at S-VYASA × Intellipaat School of Technology, Bengaluru.",
  },
  {
    year: "2026",
    title: "Exploring AI-Powered Development",
    description:
      "Started experimenting with AI coding agents like OpenAI Codex and Google Antigravity to turn ideas into functional software solutions.",
  },
  {
    year: "2026",
    title: "Building Real-World Projects",
    description:
      "Worked on projects like JeevanSYNC, PharmaLink, Keyvora, and RoboVerse, exploring application development, backend integration, and database connectivity.",
  },
  {
    year: "2026",
    title: "Growing as a Developer",
    description:
      "Participated in collaborative development and startup-oriented activities while strengthening my programming, problem-solving, and software engineering skills.",
    isLatest: true,
  },
];
