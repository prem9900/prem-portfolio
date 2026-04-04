"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const highlights = [
  "End-to-end delivery: frontend, APIs, data modeling, deployment",
  "Healthcare & analytics: real users, compliance-minded design",
  "Clear architecture: documented decisions, maintainable codebases",
];

export function Hero() {
  return (
    <section className="relative flex min-h-[min(100dvh,920px)] items-center pt-20 pb-16">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-600 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 dark:text-neutral-400">
                Full-stack engineer
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]" />
                Open to opportunities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="mt-6 text-4xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
            >
              Production systems for
              <span className="block text-neutral-500 dark:text-neutral-400">
                healthcare &amp; product analytics.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-[17px]"
            >
              I design and ship full-stack web products — from UX and APIs to databases and
              deployment — with a focus on clarity, performance, and long-term maintainability.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="mt-8 space-y-3 border-l-2 border-neutral-200 pl-5 dark:border-neutral-800"
            >
              {highlights.map((line) => (
                <li
                  key={line}
                  className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                >
                  {line}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Button href="/projects" size="lg" className="rounded-md shadow-sm">
                View work
                <ArrowRight size={16} strokeWidth={2} />
              </Button>
              <Button href="/contact" variant="outline" size="lg" className="rounded-md border-neutral-300 bg-white/60 dark:border-neutral-700 dark:bg-neutral-950/40">
                Schedule a conversation
              </Button>
              <a
                href="/resume.pdf"
                download="Prem_FullStack_Developer_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
              >
                <Download size={15} strokeWidth={2} />
                Download CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-neutral-200/80 pt-8 dark:border-neutral-800/80"
            >
              <Link
                href="https://github.com/prem9900"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
              >
                <GithubIcon size={17} />
                GitHub
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
              >
                <LinkedinIcon size={17} />
                LinkedIn
              </Link>
            </motion.div>
          </div>

          {/* Professional summary card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative"
          >
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-neutral-200/80 via-transparent to-neutral-200/40 dark:from-neutral-700/50 dark:to-neutral-800/30" />
            <div className="relative overflow-hidden rounded-2xl border border-neutral-200/90 bg-white/90 p-8 shadow-[0_1px_0_0_rgb(0_0_0/0.04),0_24px_48px_-12px_rgb(0_0_0/0.08)] backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-950/85 dark:shadow-[0_1px_0_0_rgb(255_255_255/0.04),0_24px_48px_-12px_rgb(0_0_0/0.45)]">
              <div className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-6 dark:border-neutral-800/80">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-500">
                    Profile
                  </p>
                  <p className="mt-2 text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
                    Prem
                  </p>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    Full-Stack Engineer
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-600 dark:border-neutral-700 dark:bg-neutral-900/80 dark:text-neutral-400">
                  <MapPin size={12} className="opacity-70" />
                  Remote / India
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-4 border-b border-neutral-100 pb-6 dark:border-neutral-800/80">
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-500">
                    Experience
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold tabular-nums text-neutral-950 dark:text-neutral-50">
                    3+
                  </dd>
                  <dd className="text-xs text-neutral-500">years shipping</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-500">
                    Products
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold tabular-nums text-neutral-950 dark:text-neutral-50">
                    3
                  </dd>
                  <dd className="text-xs text-neutral-500">live systems</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-500">
                    Stack
                  </dt>
                  <dd className="mt-1 text-sm font-medium leading-snug text-neutral-800 dark:text-neutral-200">
                    Next.js · TS · Node
                  </dd>
                  <dd className="text-xs text-neutral-500">+ data &amp; infra</dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-500">
                  Core expertise
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "System design",
                    "REST APIs",
                    "PostgreSQL / MongoDB",
                    "React / Next.js",
                    "Cloud deploy",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-neutral-200/90 bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tech strip — more restrained */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.45 }}
          className="mt-20 border-t border-neutral-200/90 pt-10 dark:border-neutral-800/90"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-600">
            Technologies
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Next.js",
              "TypeScript",
              "React",
              "Node.js",
              "PostgreSQL",
              "MongoDB",
              "Tailwind CSS",
              "Docker",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-neutral-200/80 bg-white/50 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950/40 dark:text-neutral-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
