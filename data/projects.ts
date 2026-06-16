import { Project } from "@/types";

// To show a real screenshot instead of the gradient banner, add an `image`
// field to any project, e.g. image: require('@/assets/images/projects/smart-harvest.png').
// See assets/images/projects/README.md for details.
export const projects: Project[] = [
  {
    id: "smart-harvest",
    title: "Smart Harvest",
    tagline:
      "Empowering farmers & admins with smart crop monitoring and forecasting.",
    description:
      "ML-powered platform for crop recommendation and plant disease detection via image analysis, paired with monitoring dashboards for farmers and administrators.",
    category: "Agriculture · Machine Learning",
    initials: "SH",
    accent: "#16A34A",
    accentGradient: ["#22C55E", "#15803D"],
    image: require("../assets/images/projects/smartharvest.png"),
    stack: ["Python", "Machine Learning", "Laravel", "MySQL"],
  },
  {
    id: "prism",
    title: "PRISM",
    tagline: "Smart procurement. Transparent governance. Better education.",
    description:
      "An integrated, AI-assisted procurement management system for Batangas State University (TNEU ARASOF–Nasugbu) with budget tracking and multi-step approval workflows.",
    category: "Procurement · Web System",
    initials: "PR",
    accent: "#C8102E",
    accentGradient: ["#E11D48", "#7F0E20"],
    image: require("../assets/images/projects/prism.png"),
    stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
  },
  {
    id: "skillhive",
    title: "SkillHive",
    tagline: "Find your next opportunity, faster.",
    description:
      "AI-powered internship matching that connects students with the right roles using AI-driven recommendations, profile insights, and real-time application tracking.",
    category: "EdTech · AI Matching",
    initials: "SK",
    accent: "#0D9488",
    accentGradient: ["#2DD4BF", "#0F172A"],
    image: require("../assets/images/projects/skillhive.png"),
    stack: ["React", "JavaScript", "AI Matching", "MySQL"],
  },
  {
    id: "atlas",
    title: "ATLAS",
    tagline: "Prepare clean, trusted analytics dashboards.",
    description:
      "A data workspace that profiles, cleans, analyzes, and visualizes CSV/XLSX spreadsheet data through a structured five-step workflow built for reliable reporting.",
    category: "Data · Analytics",
    initials: "AT",
    accent: "#0F766E",
    accentGradient: ["#14B8A6", "#134E4A"],
    image: require("../assets/images/projects/atlas.png"),
    stack: ["Python", "Data Processing", "MySQL", "Dashboards"],
  },
];
