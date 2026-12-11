export interface Project {
  id: string;
  index: string;
  code: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "jeevansync",
    index: "01",
    code: "JEEVANSYNC",
    title: "JeevanSYNC",
    category: "Personal Project",
    description:
      "An intelligent healthcare coordination platform designed to connect patients, doctors, hospitals, and emergency services through features like appointment booking, AI health assistance, blood bank coordination, medicine inventory, and ambulance management.",
    tags: ["Healthcare Tech", "AI Integration", "Web Development", "APIs"],
    githubUrl: "https://github.com/codewithrituraj/JeevanSYNC",
  },
  {
    id: "pharmalink",
    index: "02",
    code: "PHARMALINK",
    title: "PharmaLink",
    category: "Personal Project",
    description:
      "A B2B pharmaceutical procurement platform that simplifies medicine sourcing by connecting pharmacies and manufacturers through product discovery, inventory management, purchase orders, order tracking, and role-based dashboards.",
    tags: [
      "Web Development",
      "Backend Development",
      "Database Management",
      "APIs",
    ],
    githubUrl: "https://github.com/codewithrituraj/Pharmalink",
  },
  {
    id: "keyvora",
    index: "03",
    code: "KEYVORA",
    title: "Keyvora",
    category: "Personal Project",
    description:
      "A Monkeytype-inspired typing speed platform that makes practice fun. Choose timed tests from 15 seconds to 5 minutes, pick a difficulty level (Beginner, Learner or Master), or paste your own text to practice on. Track your progress with a live typing heatmap, a progress timeline, and XP, streaks and badges. Start as a guest or sign in with Google.",
    // TODO: add tech tags
    tags: [],
    githubUrl: "https://github.com/codewithrituraj/Keyvora",
  },
  {
    id: "roboverse",
    index: "04",
    code: "ROBOVERSE",
    title: "RoboVerse",
    category: "Group Project",
    description:
      "A collaborative robotics-focused project where I contributed to backend development, particularly database connectivity and integration, helping connect the application's backend with its data layer.",
    tags: ["Backend Development", "Database Connectivity", "Integration"],
    githubUrl: "https://github.com/tanmay605123/RoboVerse",
  },
];
