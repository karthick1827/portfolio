import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiNeon,
  SiMysql,
  SiPython,
  SiGit,
  SiGithub,
} from "react-icons/si";
import {
  Boxes,
  Layers,
  Database,
  BarChart3,
  PieChart,
  FileSpreadsheet,
  Cloud,
  Bug,
} from "lucide-react";

export interface SkillIcon {
  Icon: IconType | typeof Boxes;
  color: string;
}

// Real simple-icons brand marks where available; a curated Lucide fallback
// (with the same accent palette) for tools that don't ship an official
// logo in this icon set (Zustand, Oracle SQL, Power BI, Tableau, Excel, AWS).
export const SKILL_ICONS: Record<string, SkillIcon> = {
  HTML: { Icon: SiHtml5, color: "#E34F26" },
  CSS: { Icon: SiCss, color: "#2965F1" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
  React: { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#F8FAFC" },
  Redux: { Icon: SiRedux, color: "#764ABC" },
  Zustand: { Icon: Boxes, color: "#F59E0B" },
  "Context API": { Icon: Layers, color: "#06B6D4" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { Icon: SiExpress, color: "#F8FAFC" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  "Oracle SQL": { Icon: Database, color: "#F59E0B" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  NeonDB: { Icon: SiNeon, color: "#00E599" },
  MySQL: { Icon: SiMysql, color: "#4479A1" },
  "Python (Fundamentals)": { Icon: SiPython, color: "#3776AB" },
  "Power BI": { Icon: BarChart3, color: "#F59E0B" },
  Tableau: { Icon: PieChart, color: "#4F46E5" },
  Excel: { Icon: FileSpreadsheet, color: "#16A34A" },
  "AWS Cloud Fundamentals": { Icon: Cloud, color: "#06B6D4" },
  Git: { Icon: SiGit, color: "#F05032" },
  GitHub: { Icon: SiGithub, color: "#F8FAFC" },
  "Manual/Software Testing": { Icon: Bug, color: "#7C3AED" },
};
