export interface SkillCategory {
  id: string;
  label: string;
  direction: "left" | "right";
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    direction: "left",
    items: ["Python", "JavaScript", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    label: "Frontend",
    direction: "right",
    items: [
      "HTML & CSS",
      "JavaScript",
      "Responsive Web Design",
      "DOM Manipulation",
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    direction: "left",
    items: ["Node.js", "REST APIs", "JSON", "CRUD Operations"],
  },
  {
    id: "ai-agentic",
    label: "AI & Agentic",
    direction: "right",
    items: [
      "AI-Assisted Development",
      "OpenAI Codex",
      "Google Antigravity",
      "Prompt Engineering",
      "AI-Powered App Development",
      "Generative AI",
      "Agentic AI",
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    direction: "left",
    items: ["Git & GitHub", "VS Code", "macOS Terminal", "Google AI Studio"],
  },
  {
    id: "core-cs",
    label: "Core CS",
    direction: "right",
    items: [
      "Data Structures & Algorithms (Learning)",
      "Object-Oriented Programming",
      "Problem Solving",
      "Python Fundamentals",
    ],
  },
];
