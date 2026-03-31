"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <SectionHeading
            label="Projects"
            title="Selected Work"
            description="Products I've built end-to-end"
            className="mb-0"
          />
          <Button href="/projects" variant="ghost" size="sm" className="hidden md:flex flex-shrink-0">
            All projects <ArrowRight size={14} />
          </Button>
        </div>

        <div className="space-y-4">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.1}>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="group"
              >
                <Link href={`/projects/${project.slug}`}>
                  <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 bg-white dark:bg-neutral-900/30 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-all duration-200">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {project.title}
                          </h3>
                          <Badge
                            variant={project.status === "Live" ? "success" : "warning"}
                          >
                            {project.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3 line-clamp-2">
                          {project.tagline}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack[0].items.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ArrowRight
                        size={16}
                        className="text-neutral-400 dark:text-neutral-600 group-hover:text-blue-500 transition-colors flex-shrink-0 mt-1"
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <Button href="/projects" variant="outline" className="w-full">
            View all projects <ArrowRight size={14} />
          </Button>
        </div>
      </div>
    </section>
  );
}
