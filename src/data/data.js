import restaurant from "../assets/restaurant.jpg";
import wardrobe from "../assets/wardrobe.png";
import digitalhub from "../assets/digitalHub_LMS.png";
import beyondthesky from "../assets/beyond_the_sky.png";
import nexpay from "../assets/nexpay.png";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiVuedotjs,
  SiExpress,
  SiNestjs,
  SiDjango,
  SiMongodb,
  SiPostgresql,
  SiGithub,
  SiNextdotjs,
  SiTypescript,
  SiFastify,
  SiPrisma,
  SiFastapi,
} from "react-icons/si";

export const statsData = [
  {
    value: "2+",
    label: "Years Experience",
  },
  {
    value: "7+",
    label: "Completed Projects",
  },
  {
    value: "50%",
    label: "Performance Improvement",
  },
];

export const experienceData = [
  {
    date: "Jan 2026 – May 2026",
    title: "Full Stack Web Development Intern",
    company: "The Digital Hub | Lebanon",
    tasks: [
      "Built full-stack applications using MERN, Vue, Next.js, NestJS, PostgreSQL, and Django",
      "Developed AI-powered features integrated into real-world applications using modern APIs",
      "Applied clean architecture principles, SOLID design concepts, and Agile workflows",
      "Collaborated in remote teams while also delivering features independently from planning to deployment",
    ],
  },
  {
    date: "Sep 2025 – Nov 2025",
    title: "Freelance Web Developer",
    company: "Self-Employed | Remote",
    tasks: [
      "Designed and developed custom websites tailored to client needs",
      "Built secure and scalable frontend and backend features",
      "Communicated directly with clients to define requirements and deliver on time",
      "Focused on performance optimization and responsive design across devices",
    ],
  },
  {
    date: "Nov 2024 – Jan 2025",
    title: "Web Developer (Frontend & Backend)",
    company: "StoreZon | Remote (Dubai-based)",
    tasks: [
      "Developed responsive web applications using HTML, CSS, JavaScript",
      "Integrated RESTful APIs to connect frontend and backend systems",
      "Improved website performance, reducing load times by 50%",
      "Worked in a collaborative environment with design and development teams",
    ],
  },
];

export const projectsData = [
  {
    id: 1,
    title: "3D-wARdrobe",
    description:
      "3D-wARdrobe is a web application that enhances e-commerce through a 3D virtual fitting room, allowing users to visualize clothing digitally and experience a more immersive online shopping journey.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    github: "#",
    image: wardrobe,
  },
  {
    id: 2,
    title: "Restaurant Website",
    description:
      "A user-friendly web project that displays the restaurant’s menu, services, and contact information to help customers easily explore and connect with the business.",
    technologies: ["HTML", "CSS", "JavaScript", "MySQL", "PHP"],
    github: "#",
    image: restaurant,
  },
  {
    id: 3,
    title: "DigitalHub LMS",
    description:
      "A full-featured Learning Management System for instructors and students with structured course management and user interaction system.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/Mahmood2004/LMS-Frontend",
    image: digitalhub,
    highlights: [
      "AI assistant powered by Gemini for answering course-related questions",
      "Full course management system for instructors and students",
      "Interactive learning experience with structured modules",
    ],
  },
  {
    id: 4,
    title: "Beyond the Sky",
    description:
      "A space and astronomy platform with advanced admin capabilities and secure authentication system.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    github: "https://github.com/Mahmood2004/beyond-the-sky",
    image: beyondthesky,
    highlights: [
      "Role-based access control and secure authentication system",
      "Scalable backend architecture with clean UI system",
      "Admin dashboard for managing platform content",
    ],
  },
  {
    id: 5,
    title: "NexPay",
    description:
      "A full-stack fintech platform with AI-powered financial assistance, enabling users to manage multi-currency wallets, perform secure transactions, and analyze financial activity through natural language interactions.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Fastify",
      "PostgreSQL",
      "Prisma",
      "FastAPI",
      "Qdrant",
      "Stripe",
    ],
    github: "https://github.com/ibrahimmabrouki/Full-Stack-NexPay",
    image: nexpay,
    highlights: [
      "Multi-currency wallet system with deposits, peer-to-peer transfers, and currency conversion",
      "AI financial assistant using RAG pipeline, Qdrant vector search, and LLM integration",
      "Secure ledger-based transaction architecture with JWT authentication and Stripe payments",
    ],
  },
];

export const techs = [
  {
    icon: FaHtml5,
    name: "HTML",
    color: "#E44D26",
  },
  {
    icon: SiTailwindcss,
    name: "Tailwind CSS",
    color: "#38BDF8",
  },
  {
    icon: FaJs,
    name: "JavaScript",
    color: "#F7DF1E",
  },
  {
    icon: FaReact,
    name: "React.js",
    color: "#61DAFB",
  },
  {
    icon: SiVuedotjs,
    name: "Vue.js",
    color: "#42B883",
  },

  // Backend
  {
    icon: FaNodeJs,
    name: "Node.js",
    color: "#3C873A",
  },
  {
    icon: SiExpress,
    name: "Express.js",
    color: "#ffffff",
  },
  {
    icon: SiNestjs,
    name: "NestJS",
    color: "#E0234E",
  },
  {
    icon: SiDjango,
    name: "Django",
    color: "#092E20",
  },
  {
    icon: SiNextdotjs,
    name: "Next.js",
    color: "#ffffff",
  },
  {
    icon: FaPython,
    name: "Python",
    color: "#3776AB",
  },

  // Databases
  {
    icon: SiMongodb,
    name: "MongoDB",
    color: "#4DB33D",
  },
  {
    icon: SiPostgresql,
    name: "PostgreSQL",
    color: "#336791",
  },

  // Tools
  {
    icon: FaGitAlt,
    name: "Git",
    color: "#F05032",
  },
  {
    icon: SiGithub,
    name: "GitHub",
    color: "#ffffff",
  },

  {
    icon: SiTypescript,
    name: "TypeScript",
    color: "#3178C6",
  },
  {
    icon: SiFastify,
    name: "Fastify",
    color: "#ffffff",
  },
  {
    icon: SiPrisma,
    name: "Prisma ORM",
    color: "#2D3748",
  },
  {
    icon: SiFastapi,
    name: "FastAPI",
    color: "#009688",
  },
];

export const techsRow1 = techs.slice(0, Math.ceil(techs.length / 2));
export const techsRow2 = techs.slice(Math.ceil(techs.length / 2));
