import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { FadeIn } from "@/components/animations/FadeIn";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "System design principles, architecture decisions, and technical patterns used across my projects.",
};

const principles = [
  {
    title: "Separation of Concerns",
    description:
      "Every system I build draws clear lines between layers: presentation, business logic, and data access. This makes each layer independently testable, replaceable, and easier to reason about.",
    example: "In Blood Warriors Portal, the notification logic lives in its own service — completely decoupled from the blood request controller.",
  },
  {
    title: "API-First Design",
    description:
      "I design the API contract before building either side of it. A well-defined API allows parallel frontend and backend development, easier testing, and a natural interface for future clients.",
    example: "For Insighter, the ingestion API schema was defined in an OpenAPI spec before a single line of FastAPI code was written.",
  },
  {
    title: "Choose the Right Database",
    description:
      "Storage decisions should follow data shape and query patterns — not habits. Relational for structured data with complex queries, document stores for flexible schemas, columnar for analytics aggregations.",
    example: "Insighter uses ClickHouse for event analytics (OLAP), PostgreSQL for user/project data (OLTP), and Redis for session cache.",
  },
  {
    title: "Fail Gracefully",
    description:
      "Production systems fail. Good architecture anticipates it. Circuit breakers, retry logic, meaningful error responses, and fallback UI all prevent cascading failures from reaching users.",
    example: "The donor notification service in Blood Warriors has independent retry logic — a failed SMS doesn't abort the blood request flow.",
  },
  {
    title: "Optimize for Readability First",
    description:
      "Code is read far more than it's written. Clarity over cleverness. Self-documenting names, small functions, and explicit data flow reduce cognitive overhead for the next developer — often yourself.",
    example: "Every Prisma schema in Thalassemia Dashboard uses verbose, domain-aligned names that make query intentions obvious.",
  },
  {
    title: "Make Scaling a Later Problem",
    description:
      "Premature optimization is a trap. Start with the simplest correct architecture, instrument it well, then optimize the actual bottlenecks you can measure — not the ones you imagine.",
    example: "Blood Warriors started as a monolith. The notification service was extracted only when it was identified as the clear bottleneck.",
  },
];

const patterns = [
  { name: "Repository Pattern", description: "Abstracts data access behind an interface, making business logic storage-agnostic" },
  { name: "Command/Query Separation", description: "Read and write paths are distinct, allowing independent optimization of each" },
  { name: "Event-Driven Processing", description: "Async event queues decouple high-throughput ingestion from slower processing" },
  { name: "JWT + Refresh Tokens", description: "Stateless auth that scales without session storage, with secure renewal" },
  { name: "Optimistic UI Updates", description: "Update UI before server confirms, then reconcile — makes products feel instant" },
  { name: "Schema-First Validation", description: "Validate at the boundary — never trust raw input from clients or external systems" },
];

export default function ArchitecturePage() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <FadeIn>
          <p className="text-xs font-semibold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-3">
            Architecture
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight mb-4">
            How I Design Systems
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
            The principles, patterns, and trade-offs that guide how I architect
            products — from database decisions to deployment strategies.
          </p>
        </FadeIn>

        {/* Principles */}
        <div className="mt-16">
          <FadeIn delay={0.1}>
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
              Design Principles
            </h2>
          </FadeIn>
          <div className="space-y-6">
            {principles.map((p, i) => (
              <FadeIn key={p.title} delay={0.1 + i * 0.05}>
                <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30">
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                    {p.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                    {p.description}
                  </p>
                  <div className="pl-4 border-l-2 border-blue-200 dark:border-blue-900">
                    <p className="text-sm text-neutral-500 dark:text-neutral-500 italic">
                      {p.example}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Patterns */}
        <div className="mt-16">
          <FadeIn delay={0.1}>
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
              Patterns I Reach For
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {patterns.map((p) => (
                <div
                  key={p.name}
                  className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50"
                >
                  <p className="font-medium text-sm text-neutral-900 dark:text-neutral-100 mb-1.5">
                    {p.name}
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Per-project architecture */}
        <div className="mt-16">
          <FadeIn delay={0.1}>
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
              Project Architecture Deep-Dives
            </h2>
          </FadeIn>
          <div className="space-y-4">
            {projects.map((project, i) => (
              <FadeIn key={project.slug} delay={0.1 + i * 0.05}>
                <Link href={`/projects/${project.slug}`}>
                  <div className="group p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 bg-white dark:bg-neutral-900/30 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-all duration-200">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {project.title}
                          </h3>
                          <Badge variant={project.status === "Live" ? "success" : "warning"}>
                            {project.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3 line-clamp-2">
                          {project.architecture.overview}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.architecture.decisions.slice(0, 2).map((d) => (
                            <span
                              key={d.decision}
                              className="px-2 py-0.5 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                            >
                              {d.decision}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ArrowRight
                        size={16}
                        className="text-neutral-400 group-hover:text-blue-500 transition-colors flex-shrink-0 mt-1"
                      />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
