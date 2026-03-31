export type SkillCategory = {
  category: string;
  icon: string;
  skills: { name: string; level: "Expert" | "Proficient" | "Familiar" }[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    icon: "code",
    skills: [
      { name: "TypeScript", level: "Expert" },
      { name: "JavaScript", level: "Expert" },
      { name: "Python", level: "Proficient" },
      { name: "SQL", level: "Proficient" },
      { name: "HTML / CSS", level: "Expert" },
    ],
  },
  {
    category: "Frontend",
    icon: "monitor",
    skills: [
      { name: "React", level: "Expert" },
      { name: "Next.js", level: "Expert" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Framer Motion", level: "Proficient" },
      { name: "Recharts / Chart.js", level: "Proficient" },
    ],
  },
  {
    category: "Backend",
    icon: "server",
    skills: [
      { name: "Node.js", level: "Expert" },
      { name: "Express.js", level: "Expert" },
      { name: "FastAPI", level: "Proficient" },
      { name: "REST API Design", level: "Expert" },
      { name: "WebSockets", level: "Proficient" },
    ],
  },
  {
    category: "Databases",
    icon: "database",
    skills: [
      { name: "PostgreSQL", level: "Proficient" },
      { name: "MongoDB", level: "Expert" },
      { name: "Redis", level: "Proficient" },
      { name: "ClickHouse", level: "Familiar" },
      { name: "Prisma ORM", level: "Proficient" },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: "settings",
    skills: [
      { name: "Git & GitHub", level: "Expert" },
      { name: "Docker", level: "Proficient" },
      { name: "Vercel / Railway", level: "Expert" },
      { name: "AWS EC2", level: "Familiar" },
      { name: "CI/CD (GitHub Actions)", level: "Proficient" },
    ],
  },
  {
    category: "Architecture",
    icon: "layout",
    skills: [
      { name: "System Design", level: "Proficient" },
      { name: "Microservices", level: "Familiar" },
      { name: "API Design Patterns", level: "Proficient" },
      { name: "Database Modeling", level: "Proficient" },
      { name: "Performance Optimization", level: "Proficient" },
    ],
  },
];
