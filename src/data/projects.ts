export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  status: "Live" | "In Development" | "Completed";
  role: string;
  duration: string;
  techStack: { category: string; items: string[] }[];
  features: { title: string; description: string }[];
  architecture: {
    overview: string;
    diagram?: string;
    components: { name: string; description: string }[];
    decisions: { decision: string; reason: string }[];
  };
  links: {
    live?: string;
    github?: string;
    demo?: string;
  };
  highlights: string[];
  image: string;
};

export const projects: Project[] = [
  {
    slug: "blood-warriors-portal",
    title: "Blood Warriors Portal",
    tagline: "Connecting blood donors with thalassemia patients in real time",
    description:
      "A full-stack web portal that bridges the gap between blood donors and thalassemia patients, enabling emergency blood requests, donor registration, and transfusion scheduling.",
    longDescription:
      "Blood Warriors Portal is a mission-critical platform built to address the chronic shortage of blood donors for thalassemia patients. The system enables patients to post urgent blood requests, allows donors to register and receive location-based alerts, and provides hospitals with a centralized dashboard to manage transfusion queues. The platform processes hundreds of blood requests monthly and has a network of 500+ registered donors.",
    status: "Live",
    role: "Full-Stack Developer",
    duration: "6 months",
    techStack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS", "React Query"] },
      { category: "Backend", items: ["Node.js", "Express.js", "REST API"] },
      { category: "Database", items: ["MongoDB", "Mongoose"] },
      { category: "Auth & Security", items: ["JWT", "bcrypt", "role-based access"] },
      { category: "Infrastructure", items: ["Vercel", "Railway", "Cloudinary"] },
    ],
    features: [
      {
        title: "Emergency Blood Requests",
        description: "Patients can post urgent blood requests with blood type, quantity, and hospital location. Nearby donors receive instant notifications.",
      },
      {
        title: "Donor Registration & Profiles",
        description: "Donors register with blood type, location, and availability. Smart matching connects the right donors to requests automatically.",
      },
      {
        title: "Admin Dashboard",
        description: "Hospital admins manage donor lists, verify requests, track transfusion history, and generate monthly reports.",
      },
      {
        title: "Real-time Notifications",
        description: "Donors receive SMS and in-app alerts for nearby blood requests matching their type and availability.",
      },
      {
        title: "Transfusion History Tracking",
        description: "Patients and hospitals maintain a complete transfusion log with dates, units, and donor details.",
      },
      {
        title: "Role-based Access Control",
        description: "Separate dashboards and permissions for patients, donors, hospital staff, and system administrators.",
      },
    ],
    architecture: {
      overview:
        "The platform follows a monolithic backend with modular service separation, served through a RESTful API. The Next.js frontend consumes these APIs with React Query for caching and server-state synchronization. MongoDB stores all application data with Mongoose ODM for schema validation.",
      components: [
        {
          name: "Next.js Frontend",
          description: "Server-side rendered React application with App Router. Handles authentication state, request management UI, and donor dashboards.",
        },
        {
          name: "Express.js API Server",
          description: "RESTful API with modular route handlers for users, blood requests, notifications, and admin operations.",
        },
        {
          name: "MongoDB Database",
          description: "Document-based storage for users, blood requests, transfusion records, and notification logs.",
        },
        {
          name: "JWT Authentication",
          description: "Stateless authentication with access and refresh tokens. Role-based middleware guards protected routes.",
        },
        {
          name: "Notification Service",
          description: "Async notification dispatcher that sends in-app and SMS alerts to matching donors when blood requests are posted.",
        },
      ],
      decisions: [
        {
          decision: "MongoDB over PostgreSQL",
          reason: "Blood request data has flexible schema requirements. Document model suits the varying fields across blood types, hospitals, and request states.",
        },
        {
          decision: "REST over GraphQL",
          reason: "Simpler implementation for the team, clear endpoint separation by resource type, and sufficient for the query patterns.",
        },
        {
          decision: "JWT with refresh tokens",
          reason: "Stateless auth scales without session storage. Refresh tokens allow secure session extension without repeated logins.",
        },
      ],
    },
    links: {
      live: "https://bloodwarriors.in/home",
      github: "https://github.com/prem9900",
    },
    highlights: [
      "500+ registered blood donors",
      "300+ blood requests fulfilled",
      "Real-time donor matching algorithm",
      "Multi-role access system",
    ],
    image: "/projects/blood-warriors.png",
  },
  {
    slug: "thalassemia-dashboard",
    title: "Thalassemia Dashboard",
    tagline: "Patient management and health analytics for thalassemia care",
    description:
      "A clinical dashboard for tracking thalassemia patient records, blood counts, transfusion history, and treatment analytics — designed for use by doctors and hospital staff.",
    longDescription:
      "The Thalassemia Dashboard is a specialized healthcare management tool built for clinicians managing patients with thalassemia major and intermedia. It provides a comprehensive view of each patient's hemoglobin trends, transfusion frequency, chelation therapy, and medical history. Data visualization powered by Chart.js gives doctors actionable insights to optimize treatment schedules. The system is currently used in a regional thalassemia center managing 200+ active patients.",
    status: "Live",
    role: "Frontend Lead & System Designer",
    duration: "4 months",
    techStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Chart.js", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "Express.js"] },
      { category: "Database", items: ["PostgreSQL", "Prisma ORM"] },
      { category: "Auth", items: ["NextAuth.js", "OAuth 2.0"] },
      { category: "Deployment", items: ["Vercel", "Supabase"] },
    ],
    features: [
      {
        title: "Patient Records Management",
        description: "Complete CRUD for patient profiles including diagnosis date, blood type, weight, medications, and contact information.",
      },
      {
        title: "Hemoglobin Trend Charts",
        description: "Time-series charts visualizing hemoglobin levels across transfusions, helping doctors identify patterns and optimize intervals.",
      },
      {
        title: "Transfusion Scheduler",
        description: "Schedule and track blood transfusions with upcoming reminders, unit requirements, and compatibility checks.",
      },
      {
        title: "Chelation Therapy Tracker",
        description: "Log and monitor iron chelation therapy adherence, doses, and side effect notes per patient.",
      },
      {
        title: "Clinical Analytics",
        description: "Aggregate dashboards showing center-wide stats: average Hb levels, transfusion frequency, patient outcomes, and monthly summaries.",
      },
      {
        title: "Export & Reports",
        description: "Generate PDF and CSV reports for individual patients or cohort analysis, suitable for grant submissions and reviews.",
      },
    ],
    architecture: {
      overview:
        "The dashboard follows a React SPA frontend consuming a RESTful Node.js/Express API. PostgreSQL is used for structured relational data with Prisma as the ORM. The frontend is deployed on Vercel; the database and API are hosted on Supabase and Railway respectively.",
      components: [
        {
          name: "React SPA",
          description: "Component-based UI with React Router for navigation, Context API for global state, and Chart.js for data visualization.",
        },
        {
          name: "Express API Layer",
          description: "Structured RESTful endpoints for patient CRUD, transfusion records, analytics queries, and report generation.",
        },
        {
          name: "PostgreSQL with Prisma",
          description: "Relational database for structured patient and clinical data. Prisma provides type-safe query building and migrations.",
        },
        {
          name: "Chart.js Integration",
          description: "Custom chart components for Hb trends, transfusion calendars, and center-wide analytics visualizations.",
        },
        {
          name: "PDF Report Generator",
          description: "Server-side PDF generation using pdfkit for patient summaries and clinical reports.",
        },
      ],
      decisions: [
        {
          decision: "PostgreSQL over NoSQL",
          reason: "Clinical data is highly relational — patients, transfusions, medications, and doctors all have strict relationships that benefit from SQL joins.",
        },
        {
          decision: "Prisma ORM",
          reason: "Type-safe database access with auto-generated TypeScript types from the schema, reducing bugs in clinical data operations.",
        },
        {
          decision: "Chart.js over D3.js",
          reason: "Chart.js provides ready-made chart types suitable for clinical data and is significantly easier to integrate with React.",
        },
      ],
    },
    links: {
      live: "https://www.endthalassemia.bloodwarriors.in/",
      github: "https://github.com/prem9900",
    },
    highlights: [
      "200+ active patients managed",
      "Hemoglobin trend visualization",
      "Transfusion scheduling system",
      "PDF report generation",
    ],
    image: "/projects/thalassemia-dashboard.png",
  },
  {
    slug: "insighter",
    title: "Insighter",
    tagline: "Product analytics platform for behavioral insights and growth",
    description:
      "A product analytics SaaS tool that tracks user events, visualizes funnels, and surfaces behavioral insights to help product teams make data-driven decisions.",
    longDescription:
      "Insighter is a product analytics platform built to give product managers and growth teams deep visibility into how users interact with their applications. It captures custom events via a lightweight JavaScript SDK, processes them through a streaming pipeline, and surfaces them as funnels, retention graphs, and user journey maps in a clean dashboard. The platform supports multi-project workspaces, team collaboration, and custom event schemas.",
    status: "Live",
    role: "Product Engineer & Architect",
    duration: "Ongoing",
    techStack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"] },
      { category: "Backend", items: ["Python", "FastAPI", "Celery"] },
      { category: "Database", items: ["PostgreSQL", "ClickHouse", "Redis"] },
      { category: "Infrastructure", items: ["Docker", "Nginx", "AWS EC2"] },
      { category: "SDK", items: ["Vanilla JavaScript", "npm package"] },
    ],
    features: [
      {
        title: "Event Tracking SDK",
        description: "Lightweight JavaScript SDK (<5KB) that product teams drop into their app to capture custom events, page views, and user sessions.",
      },
      {
        title: "Funnel Analysis",
        description: "Define multi-step funnels and visualize conversion rates at each step. Identify where users drop off in key flows.",
      },
      {
        title: "User Retention Charts",
        description: "Cohort-based retention analysis showing how different user segments retain over days, weeks, and months.",
      },
      {
        title: "Custom Dashboards",
        description: "Drag-and-drop dashboard builder where teams can pin their most important metrics and share views across the workspace.",
      },
      {
        title: "User Journey Maps",
        description: "Visualize common paths users take through the product, identifying friction points and unexpected behaviors.",
      },
      {
        title: "Team Workspaces",
        description: "Multi-project workspaces with role-based access for PMs, engineers, and executives with different permission levels.",
      },
    ],
    architecture: {
      overview:
        "Insighter uses a microservices-inspired architecture with a Next.js frontend, a FastAPI ingestion service, a ClickHouse analytics warehouse, and Redis for caching. Event data flows from the JS SDK → FastAPI ingestion → Celery queue → ClickHouse. Dashboard queries are served from ClickHouse with Redis caching for frequent queries.",
      components: [
        {
          name: "JavaScript SDK",
          description: "Browser SDK that intercepts user interactions and sends batched events to the ingestion API. Supports SPAs and server-side rendering.",
        },
        {
          name: "FastAPI Ingestion Service",
          description: "High-throughput HTTP endpoint that validates, transforms, and queues incoming events for async processing.",
        },
        {
          name: "Celery Worker Queue",
          description: "Distributed task queue that processes events from Redis broker, applies transformations, and writes to ClickHouse in batches.",
        },
        {
          name: "ClickHouse Analytics DB",
          description: "Column-oriented OLAP database optimized for aggregation queries over billions of events. Powers all dashboard queries.",
        },
        {
          name: "Next.js Dashboard",
          description: "Frontend dashboard with Recharts for visualizations, real-time query builder, and team management.",
        },
        {
          name: "Redis Cache Layer",
          description: "Caches repeated dashboard queries and stores SDK session state, significantly reducing ClickHouse query load.",
        },
      ],
      decisions: [
        {
          decision: "ClickHouse over PostgreSQL for analytics",
          reason: "Analytics queries aggregate millions of rows — ClickHouse's columnar storage and vectorized execution is 100-1000x faster than row-based databases for these patterns.",
        },
        {
          decision: "FastAPI over Express for ingestion",
          reason: "Python's async FastAPI handles high-concurrency event ingestion efficiently. The team's stronger Python expertise also contributed.",
        },
        {
          decision: "Celery queue for event processing",
          reason: "Decouples ingestion from processing, prevents data loss during spikes, and allows horizontal scaling of workers independently.",
        },
        {
          decision: "Lightweight JS SDK",
          reason: "Heavy SDKs hurt page performance. A <5KB SDK with batched sends minimizes performance impact while maintaining data fidelity.",
        },
      ],
    },
    links: {
      live: "https://www.insighter.co.in/",
      github: "https://github.com/prem9900",
    },
    highlights: [
      "Custom event tracking SDK",
      "ClickHouse analytics warehouse",
      "Funnel & retention analysis",
      "Multi-project workspaces",
    ],
    image: "/projects/insighter.png",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
