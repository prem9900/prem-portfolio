"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  variant?: "compact" | "full";
};

export function ProjectCard({ project, variant = "full" }: ProjectCardProps) {
  if (variant === "compact") {
    return (
      <Link href={`/projects/${project.slug}`}>
        <motion.div
          whileHover={{ y: -2 }}
          className="group p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 bg-white dark:bg-neutral-900/30 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-all duration-200 h-full"
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {project.title}
            </h3>
            <Badge variant={project.status === "Live" ? "success" : "warning"}>
              {project.status}
            </Badge>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
            {project.tagline}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack[0].items.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link href={`/projects/${project.slug}`}>
      <motion.div
        whileHover={{ y: -2 }}
        className="group p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 bg-white dark:bg-neutral-900/30 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-all duration-200"
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              <Badge variant={project.status === "Live" ? "success" : "warning"}>
                {project.status}
              </Badge>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              {project.role} · {project.duration}
            </p>
          </div>
          <ArrowRight
            size={16}
            className="text-neutral-400 group-hover:text-blue-500 transition-colors flex-shrink-0 mt-1"
          />
        </div>

        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
          {project.description}
        </p>

        <div className="mb-4">
          <p className="text-xs text-neutral-400 dark:text-neutral-600 mb-2 font-mono">
            HIGHLIGHTS
          </p>
          <div className="grid grid-cols-2 gap-1">
            {project.highlights.map((h) => (
              <span key={h} className="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                <span className="text-blue-500">·</span> {h}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap gap-1.5">
          {project.techStack.flatMap((c) => c.items).slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </Link>
  );
}
