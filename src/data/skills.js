import { FaGitAlt, FaHtml5, FaJs, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import {
  SiAngular,
  SiDjango,
  SiExpress,
  SiFastapi,
  SiFastify,
  SiGithub,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

/** Columns is how many logos stand in a row on a wide screen. */
export const skillLayers = [
  {
    tone: "screen",
    name: "Screen",
    note: "What people see and use",
    columns: 5,
    skills: [
      { name: "React.js", Icon: FaReact, color: "#0a7ea4" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#12161c" },
      { name: "Angular", Icon: SiAngular, color: "#c3002f" },
      { name: "Vue.js", Icon: SiVuedotjs, color: "#2e8b63" },
      { name: "React Native", Icon: TbBrandReactNative, color: "#0a7ea4" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
      { name: "JavaScript", Icon: FaJs, color: "#c9a400" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#0891b2" },
      { name: "HTML", Icon: FaHtml5, color: "#e34f26" },
    ],
  },
  {
    tone: "api",
    name: "Server",
    note: "Rules, services and APIs",
    columns: 4,
    skills: [
      { name: "Node.js", Icon: FaNodeJs, color: "#3c873a" },
      { name: "Express.js", Icon: SiExpress, color: "#12161c" },
      { name: "NestJS", Icon: SiNestjs, color: "#e0234e" },
      { name: "Fastify", Icon: SiFastify, color: "#12161c" },
      { name: "Django", Icon: SiDjango, color: "#0c4b33" },
      { name: "FastAPI", Icon: SiFastapi, color: "#05998b" },
      { name: "Python", Icon: FaPython, color: "#306998" },
    ],
  },
  {
    tone: "data",
    name: "Data",
    note: "What the system remembers",
    columns: 3,
    skills: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
      { name: "MongoDB", Icon: SiMongodb, color: "#3f8f3c" },
      { name: "Prisma", Icon: SiPrisma, color: "#2d3748" },
    ],
  },
  {
    tone: "ai",
    name: "Tools",
    note: "How the work moves",
    columns: 2,
    skills: [
      { name: "Git", Icon: FaGitAlt, color: "#de4c36" },
      { name: "GitHub", Icon: SiGithub, color: "#12161c" },
    ],
  },
];
