import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FadeIn } from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack projects including Blood Warriors Portal, Thalassemia Dashboard, and Insighter — built with Next.js, TypeScript, and Node.js.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <FadeIn>
          <p className="text-xs font-semibold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-3">
            Work
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight mb-4">
            Projects
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed">
            End-to-end products I&apos;ve designed, built, and deployed — from
            healthcare platforms to analytics tools.
          </p>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-6 pb-10 border-b border-neutral-100 dark:border-neutral-900">
            {[
              { label: "Projects", value: projects.length.toString() },
              { label: "Live in production", value: projects.filter((p) => p.status === "Live").length.toString() },
              { label: "In development", value: projects.filter((p) => p.status === "In Development").length.toString() },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{s.value}</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-500">{s.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Projects list */}
        <div className="mt-10 space-y-6">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.1}>
              <ProjectCard project={project} variant="full" />
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
