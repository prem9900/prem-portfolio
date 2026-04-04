import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { projects, getProjectBySlug } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Back */}
        <FadeIn>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            All Projects
          </Link>
        </FadeIn>

        {/* Header */}
        <FadeIn delay={0.05}>
          <div className="flex flex-wrap items-start gap-3 mb-2">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
              {project.title}
            </h1>
            <Badge
              variant={project.status === "Live" ? "success" : "warning"}
              className="mt-2"
            >
              {project.status}
            </Badge>
          </div>
          <p className="text-xl text-neutral-500 dark:text-neutral-400 mt-2 mb-6">
            {project.tagline}
          </p>
        </FadeIn>

        {/* Meta */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-x-6 gap-y-2 pb-8 mb-8 border-b border-neutral-100 dark:border-neutral-900 text-sm">
            <div>
              <span className="text-neutral-400 dark:text-neutral-600">Role</span>
              <span className="ml-2 text-neutral-700 dark:text-neutral-300">{project.role}</span>
            </div>
            <div>
              <span className="text-neutral-400 dark:text-neutral-600">Duration</span>
              <span className="ml-2 text-neutral-700 dark:text-neutral-300">{project.duration}</span>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <FadeIn delay={0.15}>
              <section>
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Overview
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {project.longDescription}
                </p>
              </section>
            </FadeIn>

            {/* Features */}
            <FadeIn delay={0.2}>
              <section>
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
                  Features
                </h2>
                <div className="space-y-4">
                  {project.features.map((feature) => (
                    <div
                      key={feature.title}
                      className="pl-4 border-l-2 border-neutral-200 dark:border-neutral-800"
                    >
                      <h3 className="font-medium text-neutral-800 dark:text-neutral-200 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </FadeIn>

            {/* Architecture */}
            <FadeIn delay={0.25}>
              <section>
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Architecture
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                  {project.architecture.overview}
                </p>

                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3 uppercase tracking-wide">
                  Components
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {project.architecture.components.map((comp) => (
                    <div
                      key={comp.name}
                      className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50"
                    >
                      <p className="font-medium text-sm text-neutral-900 dark:text-neutral-100 mb-1">
                        {comp.name}
                      </p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {comp.description}
                      </p>
                    </div>
                  ))}
                </div>

                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3 uppercase tracking-wide">
                  Design Decisions
                </h3>
                <div className="space-y-3">
                  {project.architecture.decisions.map((d) => (
                    <div
                      key={d.decision}
                      className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800"
                    >
                      <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">
                        {d.decision}
                      </p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {d.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </FadeIn>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Links */}
            <FadeIn delay={0.2}>
              <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-600 mb-3">
                  Links
                </h3>
                <div className="space-y-2">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <ExternalLink size={14} />
                      Live Site
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <GithubIcon size={14} />
                      GitHub Repository
                    </a>
                  )}
                  {!project.links.live && !project.links.github && (
                    <p className="text-xs text-neutral-400 dark:text-neutral-600 italic">
                      Private repository
                    </p>
                  )}
                </div>
              </div>
            </FadeIn>

            {/* Highlights */}
            <FadeIn delay={0.25}>
              <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-600 mb-3">
                  Highlights
                </h3>
                <ul className="space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                      <span className="text-blue-500 mt-0.5">·</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Tech Stack */}
            <FadeIn delay={0.3}>
              <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-600 mb-3">
                  Tech Stack
                </h3>
                <div className="space-y-3">
                  {project.techStack.map((category) => (
                    <div key={category.category}>
                      <p className="text-xs text-neutral-400 dark:text-neutral-600 mb-1.5">
                        {category.category}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {category.items.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Other projects */}
        <FadeIn delay={0.3}>
          <div className="mt-16 pt-8 border-t border-neutral-100 dark:border-neutral-900">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                Other Projects
              </h2>
              <Button href="/projects" variant="ghost" size="sm">
                All projects <ArrowLeft size={14} className="rotate-180" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {projects
                .filter((p) => p.slug !== slug)
                .map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    className="group p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 bg-white dark:bg-neutral-900/30 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-all duration-200"
                  >
                    <h3 className="font-medium text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-1">
                      {p.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-500 line-clamp-2">
                      {p.tagline}
                    </p>
                  </Link>
                ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
