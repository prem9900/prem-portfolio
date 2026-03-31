export type Experience = {
  company: string;
  role: string;
  duration: string;
  location: string;
  type: "Full-time" | "Part-time" | "Freelance" | "Contract";
  description: string;
  achievements: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    company: "Blood Warriors Foundation",
    role: "Full-Stack Developer",
    duration: "Jan 2024 – Present",
    location: "Remote",
    type: "Contract",
    description:
      "Leading development of the Blood Warriors Portal — a platform connecting blood donors with thalassemia patients. Responsible for full-stack development, system architecture, and deployment.",
    achievements: [
      "Built and launched a full-stack donor-patient matching platform from scratch",
      "Onboarded 500+ donors and facilitated 300+ blood request fulfillments",
      "Designed real-time notification system using WebSockets for instant donor alerts",
      "Implemented role-based access control for patients, donors, hospital staff, and admins",
    ],
    tech: ["Next.js", "Node.js", "MongoDB", "Express.js", "JWT", "Tailwind CSS"],
  },
  {
    company: "Thalassemia Care Center",
    role: "Frontend Lead",
    duration: "Aug 2023 – Jan 2024",
    location: "On-site",
    type: "Contract",
    description:
      "Led frontend development and system design for the Thalassemia Dashboard — a clinical management tool used by doctors to track patient records, transfusion history, and health analytics.",
    achievements: [
      "Designed and built clinical dashboard managing 200+ active patients",
      "Created hemoglobin trend visualization system with Chart.js",
      "Built transfusion scheduling module with reminders and compatibility checks",
      "Implemented PDF report generation for patient summaries and grant submissions",
    ],
    tech: ["React", "TypeScript", "Chart.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
  },
  {
    company: "Insighter",
    role: "Product Engineer & Architect",
    duration: "Jun 2024 – Present",
    location: "Remote",
    type: "Full-time",
    description:
      "Building Insighter from the ground up — a product analytics SaaS platform. Responsible for product architecture, SDK development, data pipeline design, and frontend dashboard.",
    achievements: [
      "Architected event streaming pipeline: SDK → FastAPI → Celery → ClickHouse",
      "Built lightweight JavaScript SDK (<5KB) for event tracking across web apps",
      "Designed ClickHouse schema optimized for aggregation queries at scale",
      "Created drag-and-drop dashboard builder with custom metric visualizations",
    ],
    tech: ["Next.js", "FastAPI", "ClickHouse", "Celery", "Redis", "PostgreSQL", "Docker"],
  },
];
