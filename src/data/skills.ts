import type { Skill } from "@/types";
import {
  SiPython,
  SiFastapi,
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiPandas,
  SiNumpy,
  SiGit,
  SiGithubactions,
  SiLinux,
  SiDocker,
  SiScikitlearn,
  SiJsonwebtokens,
} from "react-icons/si";
import { FiBarChart2, FiGrid } from "react-icons/fi";

export const skills: (Skill & {
  color: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
})[] = [
  { name: "Python", level: 95, category: "Languages", icon: SiPython, color: "#3776AB" },
  { name: "JavaScript", level: 91, category: "Languages", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", level: 88, category: "Languages", icon: SiTypescript, color: "#3178C6" },
  { name: "React", level: 92, category: "Frontend & UI", icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", level: 94, category: "Frontend & UI", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "FastAPI", level: 90, category: "Backend & APIs", icon: SiFastapi, color: "#009688" },
  { name: "REST API", level: 92, category: "Backend & APIs", icon: FiGrid, color: "#d4a853" },
  { name: "JWT Authentication", level: 87, category: "Backend & APIs", icon: SiJsonwebtokens, color: "#d4a853" },
  { name: "PostgreSQL", level: 84, category: "Databases", icon: SiPostgresql, color: "#4169E1" },
  { name: "MySQL", level: 82, category: "Databases", icon: SiMysql, color: "#4479A1" },
  { name: "Pandas", level: 93, category: "Data & AI/ML", icon: SiPandas, color: "#E70488" },
  { name: "NumPy", level: 88, category: "Data & AI/ML", icon: SiNumpy, color: "#4DABCF" },
  { name: "Data Visualization", level: 90, category: "Data & AI/ML", icon: FiBarChart2, color: "#d4a853" },
  { name: "Matplotlib", level: 86, category: "Data & AI/ML", icon: FiBarChart2, color: "#4F9CD9" },
  { name: "Machine Learning", level: 78, category: "Data & AI/ML", icon: SiScikitlearn, color: "#F7931E" },
  { name: "Git", level: 89, category: "DevOps & Systems", icon: SiGit, color: "#F05032" },
  { name: "GitHub Actions", level: 82, category: "DevOps & Systems", icon: SiGithubactions, color: "#2088FF" },
  { name: "Linux", level: 80, category: "DevOps & Systems", icon: SiLinux, color: "#FCC624" },
  { name: "Docker", level: 76, category: "DevOps & Systems", icon: SiDocker, color: "#2496ED" },
];

export const orbitTech = [
  "React",
  "TypeScript",
  "FastAPI",
  "Python",
  "Pandas",
  "Docker",
  "PostgreSQL",
  "Tailwind",
  "ML",
];
