/**
 * "columns" is how many logos stand in a row on a wide screen.
 * "logo" is the id of a drawing in assets/images/skill-logos.svg.
 */
export const skillLayers = [
  {
    tone: "screen",
    name: "Screen",
    note: "What people see and use",
    columns: 5,
    skills: [
      { name: "React.js", logo: "react", color: "#0a7ea4" },
      { name: "Next.js", logo: "nextjs", color: "#12161c" },
      { name: "Angular", logo: "angular", color: "#c3002f" },
      { name: "Vue.js", logo: "vue", color: "#2e8b63" },
      { name: "React Native", logo: "react-native", color: "#0a7ea4" },
      { name: "TypeScript", logo: "typescript", color: "#3178c6" },
      { name: "JavaScript", logo: "javascript", color: "#c9a400" },
      { name: "Tailwind CSS", logo: "tailwind", color: "#0891b2" },
      { name: "HTML", logo: "html", color: "#e34f26" },
    ],
  },
  {
    tone: "api",
    name: "Server",
    note: "Rules, services and APIs",
    columns: 4,
    skills: [
      { name: "Node.js", logo: "nodejs", color: "#3c873a" },
      { name: "Express.js", logo: "express", color: "#12161c" },
      { name: "NestJS", logo: "nestjs", color: "#e0234e" },
      { name: "Fastify", logo: "fastify", color: "#12161c" },
      { name: "Django", logo: "django", color: "#0c4b33" },
      { name: "FastAPI", logo: "fastapi", color: "#05998b" },
      { name: "Python", logo: "python", color: "#306998" },
    ],
  },
  {
    tone: "data",
    name: "Data",
    note: "What the system remembers",
    columns: 3,
    skills: [
      { name: "PostgreSQL", logo: "postgresql", color: "#336791" },
      { name: "MongoDB", logo: "mongodb", color: "#3f8f3c" },
      { name: "Prisma", logo: "prisma", color: "#2d3748" },
    ],
  },
  {
    tone: "ai",
    name: "Tools",
    note: "How the work moves",
    columns: 2,
    skills: [
      { name: "Git", logo: "git", color: "#de4c36" },
      { name: "GitHub", logo: "github", color: "#12161c" },
    ],
  },
];
