"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-6 py-24 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-sm font-mono text-blue-600 dark:text-blue-400 mb-4 tracking-wide">
              Available for work
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-[1.05]"
          >
            Full-Stack
            <br />
            <span className="text-neutral-400 dark:text-neutral-500">Developer.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed"
          >
            I build scalable web products from idea to deployment. Currently focused on
            healthcare tech — creating tools that connect patients with the care they need.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button href="/projects" size="lg">
              View Projects
              <ArrowRight size={16} />
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Get in Touch
            </Button>
            <a
              href="/resume.pdf"
              download="Prem_FullStack_Developer_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              <Download size={15} />
              Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-12 flex items-center gap-4"
          >
            <Link
              href="https://github.com/prem9900"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              <GithubIcon size={16} />
              GitHub
            </Link>
            <span className="text-neutral-300 dark:text-neutral-700">·</span>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              <LinkedinIcon size={16} />
              LinkedIn
            </Link>
          </motion.div>
        </div>

        {/* Tech stack strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-20 pt-8 border-t border-neutral-100 dark:border-neutral-900"
        >
          <p className="text-xs text-neutral-400 dark:text-neutral-600 mb-4 font-mono">
            PRIMARY STACK
          </p>
          <div className="flex flex-wrap gap-2">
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
                className="px-2.5 py-1 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800"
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
